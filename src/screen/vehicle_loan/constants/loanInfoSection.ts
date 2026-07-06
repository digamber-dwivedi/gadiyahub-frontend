export const loanSections = [
  {
    title: "New Vehicle",
    intro:
      "Banks provide loans on all categories of new vehicles, funding 70%-95% of the on-road price based on your CIBIL score and profile. Interest rates usually range from 8.5% to 14%. After loan approval, a Delivery Order (DO) is issued to the dealer to release the vehicle. During the loan, hypothecation is noted on the RC, removable with NOC after repayment. Loan tenure is up to 7 years. Cheques are taken for security.",
    documents: [
      {
        label: "Identity Proof (पहचान पत्र):",
        value: "Aadhaar Card / PAN Card / Passport / Voter ID",
      },
      {
        label: "Address Proof (पता प्रमाण):",
        value: "Aadhaar / Electricity Bill / Passport / Rent Agreement",
      },
      {
        label: "Income Proof (आय प्रमाण):",
        value: [
          "Salaried: Last 3 months salary slips + 6 months bank statement",
          "Self-employed: Last 2 years ITR + Business proof + Bank statement",
        ],
      },
      { value: "Photographs: 2 passport-size photos" },
      {
        value: "Bank Cheques: 5 to 7 security cheques as required by the bank",
      },
      {
        value: "Signature Verification Form: Duly signed form from the bank",
      },
    ],
    tips: Array(4).fill(
      "Security cheques given to the bank for loan processing must have the financing bank or company's name in the payee field to avoid any misuse."
    ),
  },
  {
    title: "Used Vehicle",
    intro:
      "Banks and finance companies provide loans on all types of vehicles—cars, trucks, pickups, tractors, etc. For used vehicles, they offer 60%-80% funding based on CIBIL score, condition, valuation, and ownership history. Interest rates are higher (14% to 19%). Loan tenure is up to 4 to 5 years. Cheques are taken for security.",
    documents: [
      {
        label: "Identity Proof (पहचान पत्र):",
        value: "Aadhaar Card / PAN Card / Passport / Voter ID",
      },
      {
        label: "Address Proof (पता प्रमाण):",
        value: "Aadhaar / Electricity Bill / Passport / Rent Agreement",
      },
      {
        label: "Income Proof (आय प्रमाण):",
        value: [
          "Salaried: Last 3 months salary slips + 6 months bank statement",
          "Self-employed: Last 2 years ITR + Business proof + Bank statement",
        ],
      },
      { value: "Photographs: 2 passport-size photos" },
      {
        value:
          "RC Copy of the Vehicle: Registration Certificate of the used vehicle",
      },
      { value: "Insurance Papers: Valid insurance of the vehicle" },
      {
        value: "Bank Cheques: 5 to 7 security cheques as required by the bank",
      },
      {
        value: "Signature Verification Form: Duly signed form from the bank",
      },
    ],
    tips: Array(4).fill(
      "Security cheques given to the bank for loan processing must have the financing bank or company's name in the payee field to avoid any misuse."
    ),
  },
];
