import { afterEach, describe, expect, it, vi } from "vitest";

import { submitForm } from "./submit-form";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("submitForm", () => {
  it("posts fields to Web3Forms and returns success for an accepted response", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      submitForm("New Contact Message - Glam by Dia", {
        "Full Name": "Asha Patel",
        email: "asha@example.com",
        Choices: ["Phone", "Email"],
        "Wants Updates": false,
      }),
    ).resolves.toBe(true);

    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.web3forms.com/submit",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
    );
    const requestBody = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string);
    expect(requestBody).toMatchObject({
      access_key: "7d2f49d1-4c20-42c6-a074-ec87862c4957",
      subject: "New Contact Message - Glam by Dia",
      from_name: "Glam by Dia Website",
      botcheck: false,
      "Full Name": "Asha Patel",
      email: "asha@example.com",
      Choices: "Phone, Email",
      "Wants Updates": "No",
    });
  });

  it("labels blank optional values as N/A and preserves explicit false values", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      submitForm("New Booking Enquiry - Glam by Dia", {
        "Event Date": "",
        "Preferred Time": "   ",
        "Location Address": null,
        Message: undefined,
        Choices: ["", "  "],
        "Wants Updates": false,
        "Guest Count": 0,
      }),
    ).resolves.toBe(true);

    const requestBody = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string);
    expect(requestBody).toMatchObject({
      "Event Date": "N/A",
      "Preferred Time": "N/A",
      "Location Address": "N/A",
      Message: "N/A",
      Choices: "N/A",
      "Wants Updates": "No",
      "Guest Count": "0",
    });
  });

  it("returns failure when the API response does not report success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({ success: false }),
      }),
    );

    await expect(submitForm("Test subject", { email: "asha@example.com" })).resolves.toBe(false);
  });

  it("returns failure when the network request rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await expect(submitForm("Test subject", { email: "asha@example.com" })).resolves.toBe(false);
  });
});
