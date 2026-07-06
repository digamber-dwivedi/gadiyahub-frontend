import { FaFileAlt, FaHome } from "react-icons/fa";
import { CardType } from "../type";

export const guarantorContent = {
  heading: "Vehicle Loan Guarantor",
  guide:"Guide",
  subHeading: "A guarantor must meet certain financial and legal criteria.",
  bulletPoints: [
    "Helps in Loan Approval",
    "Reduces Interest Rates",
    "Eases Credit Card Approval",
    "Builds Financial Reputation",
    "Faster Loan Disbursement",
  ],
  cards: [
    {
      icon: FaHome,
      title: "Who Can Become Guarantor",
      type: "list",
      description: [
        "Anyone with a good CIBIL score , stable income and clean financial & legal record can become a guarantor - including close family member, friends or salaried employees.",
        "A person whose name appears on a valid address proof (like an electricity bill), has Aadhaar and Pan card, and maintains a good CIBIL score with stable income.",
      ],
    },
    {
      icon: FaFileAlt,
      title: "Requirement Document.",
      type: "ul",
      list: [
        "Aadhaar card",
        "Pan card",
        "Electricity Bill",
        "Stable Income",
        "Good CIBIL Score",
        "Employee salary slip",
        "Age 21 to 58",
        "If Business ( ITR 3 Years )",
        "If Commercial Vehicle (RC, Valid Insurance)",
      ],
    },
    {
      title: "Guarantor Responsibility",
      badge: "CIBIL",
      description: `A guarantor is someone who gives the bank a legal assurance that
      the borrower will repay the EMIs on time. If the borrower fails to
      pay, the guarantor becomes responsible - either to repay the loan
      amount or to assist the bank in recovering the vehicles.`,
    },
  ] as CardType[],
};
