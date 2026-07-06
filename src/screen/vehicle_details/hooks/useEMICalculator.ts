// useEMICalculator.ts
import { useCallback, useMemo, useState } from "react";

export type ParsedPrice = {
  raw: string | number | null;
  amount: number; // integer rupee amount (rounded)
  formatted: string;
};

export type UseEMIOptions = {
  initialPrice?: string | number | null;
  initialDownPayment?: number; // absolute value in rupees (optional)
  initialDownPaymentPercent?: number; // optional percent (0-100)
  initialInterestRate?: number; // annual %
  initialDuration?: number; // months
};

export const parsePriceValue = (value: string | number | null): number => {
  if (value === null || value === undefined) return 0;
  const normalized = String(value).trim().toUpperCase();

  // CR -> crore, L -> lakh, otherwise numeric (allow commas/currency symbols)
  if (normalized.includes("CR")) {
    const numericPart = parseFloat(normalized.replace(/CR/g, "").trim());
    if (!isNaN(numericPart)) return Math.round(numericPart * 10000000);
  } else if (normalized.includes("L")) {
    const numericPart = parseFloat(normalized.replace(/L/g, "").trim());
    if (!isNaN(numericPart)) return Math.round(numericPart * 100000);
  } else {
    const numeric = parseFloat(normalized.replace(/[^\d.]/g, ""));
    if (!isNaN(numeric)) return Math.round(numeric);
  }
  return 0;
};

export default function useEMICalculator(opts: UseEMIOptions = {}) {
  const {
    initialPrice = null,
    initialDownPayment,
    initialDownPaymentPercent,
    initialInterestRate = 9.5,
    initialDuration = 60,
  } = opts;

  // canonical vehicle price in rupees (integer)
  const [vehiclePrice, setVehiclePriceRaw] = useState<number>(() =>
    parsePriceValue(initialPrice)
  );

  // internal setter that accepts number | string | null (parse and set)
  const setVehiclePrice = useCallback((val: string | number | null) => {
    setVehiclePriceRaw(parsePriceValue(val));
  }, []);

  // if user provided absolute dp use it, otherwise derive from percent or default 10%
  const defaultDpFromPrice = useMemo(
    () => Math.round(vehiclePrice * 0.1),
    [vehiclePrice]
  );

  const [downPayment, setDownPaymentRaw] = useState<number>(() => {
    if (typeof initialDownPayment === "number")
      return Math.max(
        0,
        Math.min(initialDownPayment, parsePriceValue(initialPrice))
      );
    if (typeof initialDownPaymentPercent === "number")
      return Math.round(
        parsePriceValue(initialPrice) * (initialDownPaymentPercent / 100)
      );
    return defaultDpFromPrice;
  });

  // keep downPayment in sync with price so it never exceeds price and not negative
  const setDownPayment = useCallback(
    (val: number) => {
      const clamped = Math.max(0, Math.min(Math.round(val || 0), vehiclePrice));
      setDownPaymentRaw(clamped);
    },
    [vehiclePrice]
  );

  const setDownPaymentPercent = useCallback(
    (percent: number) => {
      const p = Math.max(0, Math.min(percent || 0, 100));
      const dp = Math.round((vehiclePrice * p) / 100);
      setDownPaymentRaw(dp);
    },
    [vehiclePrice]
  );

  // interest rate (annual %)
  const [interestRate, setInterestRate] = useState<number>(initialInterestRate);

  // duration in months
  const [duration, setDuration] = useState<number>(
    Math.max(1, Math.floor(initialDuration))
  );

  // derived values
  const loanAmount = Math.max(vehiclePrice - downPayment, 0);

  // monthly interest rate (decimal)
  const monthlyInterestRate = useMemo(
    () => interestRate / 12 / 100,
    [interestRate]
  );

  // safe duration (at least 1)
  const safeDuration = Math.max(1, Math.floor(duration));

  // calculate EMI carefully (numeric-stable)
  const emi = useMemo(() => {
    if (loanAmount <= 0) return 0;
    // zero / near-zero interest => simple division
    if (Math.abs(monthlyInterestRate) < 1e-12) {
      return loanAmount / safeDuration;
    }
    const r = monthlyInterestRate;
    const numerator = loanAmount * r * Math.pow(1 + r, safeDuration);
    const denominator = Math.pow(1 + r, safeDuration) - 1;
    if (denominator === 0) return loanAmount / safeDuration;
    return numerator / denominator;
  }, [loanAmount, monthlyInterestRate, safeDuration]);

  const totalPayment = emi * safeDuration;
  const interestAmount = Math.max(0, totalPayment - loanAmount);

  // convenience getters
  const downPaymentPercent = useMemo(
    () =>
      vehiclePrice <= 0 ? 0 : Math.round((downPayment / vehiclePrice) * 100),
    [downPayment, vehiclePrice]
  );

  const formatted = {
    vehiclePrice: vehiclePrice.toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
    downPayment: downPayment.toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
    loanAmount: loanAmount.toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
    emi: Math.round(emi).toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
    totalPayment: Math.round(totalPayment).toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
    interestAmount: Math.round(interestAmount).toLocaleString(undefined, {
      maximumFractionDigits: 0,
    }),
  };

  // reset helper
  const reset = useCallback(
    (newPrice?: string | number | null) => {
      if (newPrice !== undefined) {
        const parsed = parsePriceValue(newPrice ?? null);
        setVehiclePriceRaw(parsed);
        setDownPaymentRaw(Math.round(parsed * 0.1));
      } else {
        setVehiclePriceRaw(parsePriceValue(initialPrice ?? null));
        setDownPaymentRaw(defaultDpFromPrice);
        setInterestRate(initialInterestRate);
        setDuration(Math.max(1, Math.floor(initialDuration)));
      }
    },
    [initialPrice, defaultDpFromPrice, initialInterestRate, initialDuration]
  );

  return {
    // inputs / setters
    vehiclePrice,
    setVehiclePrice,
    downPayment,
    setDownPayment,
    setDownPaymentPercent,
    downPaymentPercent,
    interestRate,
    setInterestRate,
    duration: safeDuration,
    setDuration,

    // derived
    loanAmount,
    emi,
    totalPayment,
    interestAmount,

    // formatted convenience
    formatted,

    // helpers
    parsePriceValue,
    reset,
  };
}
