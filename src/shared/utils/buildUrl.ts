export type UrlParamValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>;

export type UrlParams = Record<string, UrlParamValue>;

export function buildUrl(template: string, params: UrlParams = {}): string {
  if (!params || typeof params !== "object") return template;

  const rest: UrlParams = { ...params };
  let url = template;

  // -----------------------------
  // Replace Path Params  {slug}
  // -----------------------------
  url = url.replace(/{([^}]+)}/g, (_: string, key: string) => {
    const variations = [
      key,
      key.toLowerCase(),
      key.toUpperCase(),
      key[0]?.toUpperCase() + key.slice(1),
      key[0]?.toLowerCase() + key.slice(1),
    ];

    let value: string | number | boolean | undefined;

    for (const k of variations) {
      if (rest[k] !== undefined && rest[k] !== null) {
        value = rest[k] as string | number | boolean;
        delete rest[k];
        break;
      }
    }

    if (value === undefined) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`Missing value for {${key}} in`, template, params);
      }
      return `{${key}}`;
    }

    return encodeURIComponent(String(value));
  });

  // -----------------------------
  // Build Query Params
  // -----------------------------
  const search = new URLSearchParams();

  Object.entries(rest).forEach(([k, v]) => {
    if (v === undefined || v === null) return;

    if (Array.isArray(v)) {
      v.forEach((item) => {
        if (item !== undefined && item !== null) {
          search.append(k, String(item));
        }
      });
    } else {
      search.append(k, String(v));
    }
  });

  const qs = search.toString();
  return qs ? `${url}?${qs}` : url;
}
