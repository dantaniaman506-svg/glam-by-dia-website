import { createReadStream } from "node:fs";
import { access, stat } from "node:fs/promises";
import {
  createServer as createHttpServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { createServer as createViteServer, type ViteDevServer } from "vite";
import { ReplitConnectors } from "@replit/connectors-sdk";

import { getSubmissionSheet, submissionRow, type FormSubmission } from "../src/lib/form-submission";

const port = Number(process.env["PORT"] ?? 5000);
const isProduction = process.env["NODE_ENV"] === "production";
const root = process.cwd();
const distDirectory = resolve(root, "dist");
const maxBodyBytes = 24 * 1024;
const rateLimitWindowMs = 10 * 60 * 1000;
const maxRequestsPerWindow = 8;
const requestsByAddress = new Map<string, { count: number; resetsAt: number }>();

const mimeTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function sendJson(response: ServerResponse, status: number, body: Record<string, unknown>): void {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

function getClientAddress(request: IncomingMessage): string {
  const forwardedFor = request.headers["x-forwarded-for"];
  const forwardedAddress = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : forwardedFor?.split(",")[0]?.trim();
  return forwardedAddress || request.socket.remoteAddress || "unknown";
}

function isWithinRateLimit(address: string): boolean {
  const now = Date.now();
  const current = requestsByAddress.get(address);

  if (!current || current.resetsAt <= now) {
    requestsByAddress.set(address, { count: 1, resetsAt: now + rateLimitWindowMs });
    return true;
  }

  if (current.count >= maxRequestsPerWindow) return false;
  current.count += 1;
  return true;
}

function hasSameOrigin(request: IncomingMessage, origin: string | undefined): boolean {
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host;
    const forwardedHost = request.headers["x-forwarded-host"];
    const requestHost = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)
      ?.split(",")[0]
      ?.trim();
    const expectedHost = requestHost || request.headers.host;
    return Boolean(expectedHost && originHost === expectedHost);
  } catch {
    return false;
  }
}

async function readJsonBody(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > maxBodyBytes) throw new Error("Request body is too large.");
    chunks.push(buffer);
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}

type IncomingSubmission = {
  formType?: unknown;
  agreedTerms?: unknown;
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  phoneCountryCode?: unknown;
  phoneCallingCode?: unknown;
  notes?: unknown;
  service?: unknown;
  additionalPeopleCount?: unknown;
  wantsAdditionalPeople?: unknown;
  contactMethod?: unknown;
  locationPreference?: unknown;
  customerType?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  locationAddress?: unknown;
  hasSkinConditions?: unknown;
  skinDetails?: unknown;
  wantsPromotions?: unknown;
  skillsRequested?: unknown;
};

function recordOf(value: unknown): IncomingSubmission | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as IncomingSubmission)
    : null;
}

function cleanText(value: unknown, maxLength = 2000): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function parseSubmission(value: unknown): FormSubmission | null {
  const record = recordOf(value);
  if (!record) return null;

  const agreedTerms = record.agreedTerms === true;
  if (!agreedTerms) return null;

  if (
    record.formType !== "beauty" &&
    record.formType !== "class" &&
    record.formType !== "message"
  ) {
    return null;
  }

  const fullName = cleanText(record.fullName, 120);
  const email = cleanText(record.email, 254);
  const phone = cleanText(record.phone, 40);
  const phoneCountryCode = cleanText(record.phoneCountryCode, 5);
  const phoneCallingCode = cleanText(record.phoneCallingCode, 8);
  const notes = cleanText(record.notes, 2000);
  const service = cleanText(record.service, 160);
  const additionalPeopleCount =
    typeof record.additionalPeopleCount === "number" &&
    Number.isInteger(record.additionalPeopleCount) &&
    record.additionalPeopleCount >= 1 &&
    record.additionalPeopleCount <= 100
      ? record.additionalPeopleCount
      : undefined;

  if (!fullName || !validEmail(email) || !phone || !phoneCountryCode || !phoneCallingCode) {
    return null;
  }

  if (record.formType === "message" && !notes) return null;
  if ((record.formType === "beauty" || record.formType === "class") && !service) return null;
  if (record.wantsAdditionalPeople === true && additionalPeopleCount === undefined) return null;

  const contactMethod =
    record.contactMethod === "Phone" || record.contactMethod === "Email"
      ? record.contactMethod
      : undefined;
  const locationPreference =
    record.locationPreference === "Mobile" || record.locationPreference === "Studio"
      ? record.locationPreference
      : undefined;

  return {
    formType: record.formType,
    fullName,
    email,
    phone,
    phoneCountryCode,
    phoneCallingCode,
    agreedTerms,
    ...(record.formType !== "message" ? { service } : {}),
    ...(typeof record.customerType === "string"
      ? { customerType: cleanText(record.customerType, 100) }
      : {}),
    ...(typeof record.preferredDate === "string"
      ? { preferredDate: cleanText(record.preferredDate, 40) }
      : {}),
    ...(typeof record.preferredTime === "string"
      ? { preferredTime: cleanText(record.preferredTime, 40) }
      : {}),
    ...(locationPreference ? { locationPreference } : {}),
    ...(typeof record.locationAddress === "string"
      ? { locationAddress: cleanText(record.locationAddress, 500) }
      : {}),
    ...(contactMethod ? { contactMethod } : {}),
    ...(typeof record.hasSkinConditions === "boolean"
      ? { hasSkinConditions: record.hasSkinConditions }
      : {}),
    ...(typeof record.skinDetails === "string"
      ? { skinDetails: cleanText(record.skinDetails, 1000) }
      : {}),
    ...(notes ? { notes } : {}),
    ...(typeof record.wantsPromotions === "boolean"
      ? { wantsPromotions: record.wantsPromotions }
      : {}),
    ...(typeof record.skillsRequested === "string"
      ? { skillsRequested: cleanText(record.skillsRequested, 1000) }
      : {}),
    ...(typeof record.wantsAdditionalPeople === "boolean"
      ? { wantsAdditionalPeople: record.wantsAdditionalPeople }
      : {}),
    ...(additionalPeopleCount !== undefined ? { additionalPeopleCount } : {}),
  };
}

async function submitToSheet(submission: FormSubmission): Promise<boolean> {
  const spreadsheetId = process.env["GOOGLE_SHEETS_SPREADSHEET_ID"];
  if (!spreadsheetId) return false;

  const sheetName = getSubmissionSheet(submission.formType);
  const range = encodeURIComponent(`'${sheetName}'!A:Z`);
  const connectors = new ReplitConnectors();
  const response = await connectors.proxy(
    "google-sheet",
    `/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        values: [submissionRow(submission, new Date().toISOString())],
      }),
    },
  );

  return response.ok;
}

async function handleSubmission(
  request: IncomingMessage,
  response: ServerResponse,
  origin: string | undefined,
): Promise<void> {
  if (!hasSameOrigin(request, origin)) {
    sendJson(response, 403, { message: "Request origin is not allowed." });
    return;
  }

  if (!isWithinRateLimit(getClientAddress(request))) {
    sendJson(response, 429, { message: "Please wait before submitting another request." });
    return;
  }

  if (!request.headers["content-type"]?.toLowerCase().includes("application/json")) {
    sendJson(response, 415, { message: "Expected a JSON request." });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch {
    sendJson(response, 400, { message: "The request could not be read." });
    return;
  }

  const submission = parseSubmission(body);
  if (!submission) {
    sendJson(response, 400, { message: "Please check the required form fields and consent." });
    return;
  }

  try {
    const saved = await submitToSheet(submission);
    if (!saved) {
      console.error("[forms] Google Sheets did not accept the submission.");
      sendJson(response, 502, { message: "The request could not be saved." });
      return;
    }
    sendJson(response, 201, { saved: true });
  } catch (error) {
    console.error(
      "[forms] Google Sheets request failed.",
      error instanceof Error ? error.message : "Unknown error",
    );
    sendJson(response, 502, { message: "The request could not be saved." });
  }
}

async function serveProductionFile(
  request: IncomingMessage,
  response: ServerResponse,
  pathname: string,
): Promise<void> {
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end("Invalid path.");
    return;
  }

  const targetPath = resolve(distDirectory, `.${decodedPath}`);
  if (targetPath !== distDirectory && !targetPath.startsWith(`${distDirectory}${sep}`)) {
    response.writeHead(403).end("Forbidden.");
    return;
  }

  let filePath = targetPath;
  try {
    const targetStats = await stat(filePath);
    if (targetStats.isDirectory()) filePath = join(filePath, "index.html");
  } catch {
    filePath = join(distDirectory, "index.html");
  }

  try {
    await access(filePath);
  } catch {
    response.writeHead(503).end("The website build is not available.");
    return;
  }

  const cacheControl = decodedPath.startsWith("/assets/")
    ? "public, max-age=31536000, immutable"
    : "no-cache";
  response.writeHead(200, {
    "Content-Type": mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(filePath).pipe(response);
}

let vite: ViteDevServer | undefined;
const server = createHttpServer((request, response) => {
  void (async () => {
    const requestUrl = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

    if (requestUrl.pathname === "/api/health" && request.method === "GET") {
      sendJson(response, 200, { ok: true });
      return;
    }

    if (requestUrl.pathname === "/api/submissions") {
      if (request.method !== "POST") {
        response.setHeader("Allow", "POST");
        sendJson(response, 405, { message: "Method not allowed." });
        return;
      }
      await handleSubmission(request, response, request.headers.origin);
      return;
    }

    if (requestUrl.pathname.startsWith("/api/")) {
      sendJson(response, 404, { message: "API route not found." });
      return;
    }

    if (isProduction) {
      await serveProductionFile(request, response, requestUrl.pathname);
      return;
    }

    if (vite) {
      vite.middlewares(request, response, () => {
        if (!response.writableEnded) response.writeHead(404).end("Not found.");
      });
      return;
    }

    response.writeHead(503).end("Development server is starting.");
  })().catch((error: unknown) => {
    console.error(
      "[server] Request failed.",
      error instanceof Error ? error.message : "Unknown error",
    );
    if (!response.headersSent) {
      sendJson(response, 500, { message: "An unexpected error occurred." });
    } else {
      response.end();
    }
  });
});

if (!isProduction) {
  vite = await createViteServer({
    server: {
      middlewareMode: true,
      ws: { server },
    },
    appType: "spa",
  });
}

server.listen(port, "0.0.0.0", () => {
  console.log(`Glam by Dia server listening on port ${port}.`);
});
