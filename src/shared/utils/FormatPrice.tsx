export function formatPrice(value: number): string {
  if (value >= 10000000) {
    return (value / 10000000).toFixed(2).replace(/\.00$/, "") + "Cr";
  } else if (value >= 100000) {
    return (value / 100000).toFixed(2).replace(/\.00$/, "") + "Lac";
  } else {
    return value ? Math.round(value).toLocaleString("en-IN") : "00";
  }
}
