export const calculateEMI = (
  principal: number,
  annualRate: number,
  months: number
) => {
  const monthlyRate = annualRate / 12 / 100;
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayable = emi * months;
  const totalInterest = totalPayable - principal;

  return {
    monthlyEmi: Math.round(emi),
    loanAmount: principal,
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
  };
};