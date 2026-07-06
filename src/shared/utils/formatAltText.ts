// utils/formatAltText.ts
export function formatAltText(name: string): string {
  if (!name) return "";
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}
