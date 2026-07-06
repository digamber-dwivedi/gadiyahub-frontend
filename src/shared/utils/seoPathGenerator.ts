export function parseVariantComparisonPath(path: string): (string | null)[] {
  return path.split("-vs-").map((slug) => (slug ? slug : null));
}

export function buildVariantComparisonPath(slugs: (string | null)[]): string {
  return slugs.filter((slug): slug is string => slug !== null).join("-vs-");
}
