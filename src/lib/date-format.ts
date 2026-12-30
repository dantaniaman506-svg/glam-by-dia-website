export function formatDateForEmail(value: string | null | undefined): string {
  const date = value?.trim() ?? "";
  const parts = date.split("-");
  if (parts.length !== 3 || !parts.every((part) => /^\d+$/.test(part))) return date;

  const [year, month, day] = parts;
  if (year.length !== 4 || month.length !== 2 || day.length !== 2) return date;
  return `${day}/${month}/${year}`;
}
