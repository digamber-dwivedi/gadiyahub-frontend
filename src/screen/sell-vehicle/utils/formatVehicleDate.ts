function formatDateVehicle(value: string | null | undefined) {
  if (!value) return "—";

  const isDate =
    /^\d{4}-\d{2}-\d{2}$/.test(value) || // 2026-01-27
    /^\d{2}\/\d{2}\/\d{4}$/.test(value) || // 27/01/2026
    /^\d{1,2}\/\d{4}$/.test(value); // 2/2016

  if (!isDate) return value;

  // Handle YYYY-MM-DD or DD/MM/YYYY
  const date = new Date(value);
  if (!isNaN(date.getTime())) {
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  // Handle MM/YYYY or M/YYYY
  if (/^\d{1,2}\/\d{4}$/.test(value)) {
    const [month, year] = value.split("/");
    return `${month.padStart(2, "0")}/${year}`;
  }

  return value;
}

export { formatDateVehicle };
