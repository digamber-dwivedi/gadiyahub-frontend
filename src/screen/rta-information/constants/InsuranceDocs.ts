export const insuranceDocsData = {
  title: "Parts of Vehicle Insurance",
  description:
    "Insurance policy is a legal document that provides protection to the vehicle and its owner. It clearly mentions details about the company, policy, vehicle, and premium.",
  sections: [
    {
      heading: "1. Policy Details",
      items: [
        {
          label: "Insurance Company Name:",
          value:
            "The policy is always issued by a registered insurance company that operates under IRDA guidelines.",
        },
        {
          label: "Policy Number:",
          value:
            "A unique number generated for each policy separately. It is used for claims and renewals.",
        },
        {
          label: "Customer ID:",
          value:
            "A unique ID assigned to each policyholder by the company to maintain records.",
        },
        {
          label: "Policy Holder Name & Address:",
          value:
            "The registered owner’s name and permanent address are mentioned in the policy.",
        },
      ],
    },
    {
      heading: "2. Vehicle Information",
      items: [
        {
          label: "Vehicle Details:",
          value:
            "Includes registration number, model, engine number, chassis number, seating capacity, cubic capacity (CC), and gross vehicle weight.",
        },
        {
          label: "Financier Details:",
          value:
            "If the vehicle is financed, the financier’s name is clearly mentioned.",
        },
        {
          label: "Insured Declared Value (IDV):",
          value:
            "The current market value of the vehicle as per the insurance company’s policy. It’s calculated by subtracting depreciation from the showroom price. In case of total loss or theft, compensation up to the IDV amount is provided.",
        },
        {
          label: "Coverage Type:",
          value:
            "Specifies whether the policy is comprehensive or third-party, clearly mentioned.",
        },
      ],
    },
    {
      heading: "3. Premium & Payment Details",
      items: [
        {
          label: "Premium Amount:",
          value:
            "The fixed payment amount required by the insurance company, calculated based on IDV, coverage, and risk factors.",
        },
        {
          label: "Third-Party Premium:",
          value: "Mandatory liability premium included in the policy.",
        },
        {
          label: "GST & Charges:",
          value: "The applicable GST and other extra charges are mentioned.",
        },
        {
          label: "Total Premium:",
          value:
            "All charges are added to calculate the final premium amount, which is mentioned at the end.",
        },
      ],
    },
  ],
};
