interface InfoCard {
    title: string;
    description: string;
    extra?: string;
    tip?: string;
    image: string;
    link?: string; // 👈 new field for button link
    linkText?: string; // 👈 button text
}

export const infoCards: InfoCard[] = [
     {
        title: "🚗 Not Mandatory to buy from nearest dealer",
        description:
            "Not at all! You are not restricted to buying your car only from the nearest dealer. You can purchase your car from any authorized dealer within your state – or even from an authorized dealer in another state (as long as they provide valid documents and support) and maximum discount.",
        extra: "👉 Why this matters:\n\n✅ Better Discounts – Different dealers (even in other states) may offer bigger savings.\n\n✅ Faster Delivery – Choose a dealer with ready stock for quicker delivery.\n\n✅ More Options – Access to wider color and variant availability across dealers.\n\n✅ Better Service & Experience – Select the dealer that offers the best facilities and after-sales support.",
        tip: "💡 Tip: Always compare 2–3 dealers, including nearby districts or even other states, to get the best deal before finalizing your car.",
        image: "/assets/ic_guide/dealer-sec-img.png",
    },
    {
        title: "How does the loan process work?",
        description:
            "If you are buying a car on loan, the bank/finance company approves the loan from your city.",
        extra: "The bank issues a Delivery Order to the dealer, and any dealer across India can deliver your car.",
        tip: "Take the loan from your city, but buy the car from any dealer/city offering better deals.",
        image: "/assets/ic_guide/loan-sec-img.png",
        link: "/vehicle-loan", // 👈 loan page route
        linkText: "Explore Loan Info", // 👈 button text
    },
    {
        title: "what is insurance and why this Compulsory ?",
        description:
            "It is not mandatory to buy insurance from the dealer. You can purchase insurance from an Insurance Company, Bank, or Online Portal.",
        extra: "Dealers often quote higher premiums, while external options may provide better premiums and add-on benefits.",
        tip: "Always compare and buy insurance from where you get the maximum advantage.",
        image: "/assets/ic_guide/rating-img.png",
        link: "/vehicle-insurance", // 👈 insurance page route
        linkText: "Explore Insurance Info", // 👈 button text
    },
];
export const finalTips = [
    {
        title: "Authorized Dealers",
        description:
            "Always compare the taxes and related charges before making the purchase. If, after this comparison, the discount offered by the other state’s dealer is still higher than your total extra expenses (including time and effort), then it makes sense to buy the car from that dealer. Otherwise, it’s better to buy from your own state.",
        icon: "✅",
    },
    {
        title: "Loan",
        description:
            "Banks and financial companies adjust the rate of interest based on your CIBIL score. Check the rate of interest from at least 2–3 banks and choose the one that gives you the best offer to arrange funding and get the Delivery Order (DO).",
        icon: "🔍",
    },
    {
        title: "Insurance",
        description:
            "It is not compulsory to get insurance from the dealer. You can purchase insurance from anywhere you get the best and lowest premium offer.",
        icon: "💰",
    },
];