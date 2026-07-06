// EmiSummaryCard.tsx
import React from "react";

interface EmiSummaryCardProps {
  emi: number;
  displayedDownPaymentPercent: number;
  interestRate: number;
  duration: number;
  loanAmount: number;
  interestAmount: number;
}

const EmiSummaryCard: React.FC<EmiSummaryCardProps> = ({
  emi,
  interestRate,
  displayedDownPaymentPercent,
  duration,
  loanAmount,
  interestAmount,
}) => {
  return (
    <div className="mb-3 p-3 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20">
      <div className="text-center mb-2">
        <p className="text-sm font-medium text-gray-700 mb-1">Monthly EMI</p>
        <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          ₹{emi.toLocaleString("en-IN")}
        </h2>
        <p className="text-xs text-gray-700 mt-1">
          {(100 - displayedDownPaymentPercent).toFixed(2)}% Loan on On-Road
          Price @ {interestRate}% for {duration} Months
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
        <div className="text-center p-2 bg-white rounded-md">
          <span className="block text-xs font-medium text-gray-500 mb-0.5">
            Loan Amount
          </span>
          <span className="text-sm font-bold text-gray-800">
            ₹{Math.round(loanAmount).toLocaleString("en-IN")}
          </span>
        </div>
        <div className="text-center p-2 bg-white rounded-md">
          <span className="block text-xs font-medium text-gray-500 mb-0.5">
            Total Interest
          </span>
          <span className="text-sm font-bold text-red-600">
            ₹{Math.round(interestAmount).toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmiSummaryCard;
