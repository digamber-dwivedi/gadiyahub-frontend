import { FeeItem } from "../type";

export const feeData: FeeItem[] = [
  {
    category: "Single Digit",
    example: "0001",
    fee: "₹1,00,000 – ₹5,00,000",
  },
  {
    category: "Double Same",
    example: "1111, 7777",
    fee: "₹50,000 – ₹2,00,000",
  },
  {
    category: "Triple Same",
    example: "111, 999",
    fee: "₹30,000 – ₹1,00,000",
  },
  {
    category: "Patterns",
    example: "1234, 5050",
    fee: "₹20,000 – ₹80,000",
  },
  {
    category: "Lucky Numbers",
    example: "0786, 9999",
    fee: "₹15,000 – ₹50,000",
  },
];