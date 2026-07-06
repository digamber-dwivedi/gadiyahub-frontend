// src/shared/utils/helpers.ts
export const slugify = (text: string) =>
  String(text || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanum
    .replace(/\s+/g, "-") // spaces -> dash
    .replace(/-+/g, "-");

export const fromSlugToDisplay = (slug: string) =>
  String(slug || "")
    .split("-")
    .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ""))
    .join(" ")
    .trim();
