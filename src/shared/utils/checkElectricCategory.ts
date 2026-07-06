export const isElectricCategory = (category?: string) => {
  if (!category) return false;

  // normalize: lowercase + remove extra spaces
  const value = category.toLowerCase().replace(/\s+/g, " ").trim();

  // ✅ Strong & safe electric patterns
  const electricPatterns: RegExp[] = [
    /\belectric\b/, // Electric
    /\belectric vehicle\b/, // Electric Vehicle
    /\belectric car\b/, // Electric Car
    /\bev\b/, // EV (word boundary)
    /\be-/, // E-Car, E-Bus
    /\belectric bus\b/,
    /\belectric truck\b/,
    /\belectric tractor\b/,
    /\belectric commercial\b/,
    /\be[-\s]?rickshaw\b/, // E-Rickshaw
  ];

  return electricPatterns.some((pattern) => pattern.test(value));
};
