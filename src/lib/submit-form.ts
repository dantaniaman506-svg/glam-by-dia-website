const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "7d2f49d1-4c20-42c6-a074-ec87862c4957";

type FormValue = string | number | boolean | readonly string[] | null | undefined;
export type FormFields = Record<string, FormValue>;

function formatFieldValue(value: FormValue): string {
  if (Array.isArray(value)) {
    const joined = value
      .map((item) => item.trim())
      .filter(Boolean)
      .join(", ");
    return joined || "N/A";
  }
  if (value === true) return "Yes";
  if (value === false) return "No";
  if (value === null || value === undefined) return "N/A";
  return String(value).trim() || "N/A";
}

export async function submitForm(subject: string, fields: FormFields): Promise<boolean> {
  const payload = Object.fromEntries(
    Object.entries(fields).map(([name, value]) => [name, formatFieldValue(value)]),
  );

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        access_key: WEB3FORMS_ACCESS_KEY,
        subject,
        from_name: "Glam by Dia Website",
        botcheck: false,
      }),
    });
    const result = (await response.json()) as { success?: unknown } | null;
    return response.ok && result?.success === true;
  } catch {
    return false;
  }
}
