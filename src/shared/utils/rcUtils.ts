export const formatRcInput = (value: string) => {
  const cleaned = value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  let state = "",
    district = "",
    series = "",
    number = "";
  let index = 0;

  while (state.length < 2 && index < cleaned.length) {
    const char = cleaned[index++];
    if (/[A-Z]/.test(char)) state += char;
  }

  while (district.length < 2 && index < cleaned.length) {
    const char = cleaned[index];
    if (/[0-9]/.test(char)) {
      district += char;
      index++;
    } else break;
  }

  let remaining = cleaned.slice(index);

  const seriesMatch = remaining.match(/^[A-Z]{1,3}/);
  if (seriesMatch) {
    series = seriesMatch[0];
    index += series.length;
  }

  remaining = cleaned.slice(index);
  const numberMatch = remaining.match(/^[0-9]{1,4}/);
  if (numberMatch) number = numberMatch[0];

  const parts = [state, district];
  if (series) parts.push(series);
  if (number) parts.push(number);

  return parts.filter(Boolean).join("-");
};
export const formatRcForAPI = (value: string) => {
  if (!value) return "";
  return value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
};
