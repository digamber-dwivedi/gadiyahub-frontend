export const cibilIntroPoints = [
  "Helps in Loan Approval",
  "Eases Credit Card Approval",
  "Faster Loan Disbursement",
  "Reduces Interest Rates",
  "Builds Financial Reputation",
];

export const cibilReportPoints = [
  "Past loans and repayment history",
  "Outstanding EMIs",
  "Timely payments or defaults",
  "Loan/Credit card applications",
];

export const scoreData = [
  {
    score: "300 - 599",
    label: "❌ Very Low",
    desc: "Poor – Most banks are likely to reject",
    color: "red",
    icon: "😞",
    animation: { y: [0, -10, 0] },
  },
  {
    score: "600 - 649",
    label: "❌ Low",
    desc: "Risky borrower – Lower approval chances",
    color: "rose",
    icon: "😟",
    animation: { rotate: [0, -15, 15, 0] },
  },
  {
    score: "650 - 699",
    label: "⚠️ Average",
    desc: "Possible, but additional documentation may be required",
    color: "yellow",
    icon: "😐",
    animation: { scale: [1, 1.3, 1] },
  },
  {
    score: "700 - 749",
    label: "✅ Good",
    desc: "Good – Most banks readily approve",
    color: "green",
    icon: "😊",
    animation: { y: [0, -10, 0], rotate: [0, 10, -10, 0] },
  },
  {
    score: "750 - 900",
    label: "✅ Very Good",
    desc: "Excellent – Instant approval possible",
    color: "emerald",
    icon: "🏆",
    animation: { scale: [1, 1.2, 1] },
  },
];

export const bankReasons = [
  {
    reason: "To Assess Loan Risk",
    description:
      "Banks use the score to evaluate whether you are capable of repaying the loan.",
  },
  {
    reason: "To Determine Interest Rates",
    description:
      "A high score qualifies you for lower interest rates, whereas a poor score may lead to higher rates.",
  },
  {
    reason: "To Decide Loan Amount",
    description:
      "A strong credit score can increase your chances of securing a higher loan amount.",
  },
  {
    reason: "To Prevent Fraud",
    description:
      "It helps banks identify individuals who have defaulted on loans in the past.",
  },
];
