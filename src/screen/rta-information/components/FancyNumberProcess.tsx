"use client";

import { SectionWrapper } from "@/components/comman";

const steps = [
  {
    id: 1,
    title: "Visit State RTO / Vahan Portal",
    description:
      "Each state has its own transport portal (Delhi, Maharashtra, Rajasthan, etc.). Example: vahan.parivahan.gov.in",
  },
  {
    id: 2,
    title: "Register Online",
    description:
      "Go to the Fancy Number auction section and select 'Register'. Fill in your name, mobile number, email, address, and ID proof.",
  },
  {
    id: 3,
    title: "Pay Reserve Price",
    description:
      "Every fancy number has a reserve price based on its category. To participate, you must pay the deposit.",
  },
  {
    id: 4,
    title: "Check Available Numbers",
    description:
      "Portal will show you a list of available fancy numbers along with categories and fees.",
  },
  {
    id: 5,
    title: "Start Bidding",
    description:
      "Auction starts at a fixed date (generally 3–7 days window). You can bid higher than the reserve price.",
  },
  {
    id: 6,
    title: "Auction Close & Winner",
    description:
      "At the end, the highest bidder is allotted the fancy number. Winner is informed via email/SMS.",
  },
  {
    id: 7,
    title: "Final Payment & Allotment",
    description:
      "Winner must pay the remaining balance (above reserve price). Allotment letter is issued for RTO submission.",
  },
  {
    id: 8,
    title: "Vehicle Registration",
    description:
      "After allotment, you have 7–15 days to complete your vehicle registration with the chosen fancy number.",
  },
];

const tips = [
  "Place a minimum bid at the start, then increase near closing.",
  "Keep internet connection strong, last minutes get competitive.",
  "Do not miss auction dates; once closed, you must wait for the next batch.",
];

export default function FancyNumberProcess() {
  return (
    <SectionWrapper className="w-full sm:rounded-2xl bg-base-100 sm:py-12">
      <div className="mx-auto lg:px-6">
        {/* Heading */}
        <div className="text-center mb-4 sm:mb-8 md:mb-12">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-primary">
            Fancy Number Apply Process
          </h2>
          <p className="text-base-content/70 mt-2 max-w-2xl mx-auto max-sm:text-sm">
            Apply for a fancy number through the RTO portal. Register, pay the security deposit, 
            participate in online bidding, and get your allotment letter.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="md:grid flex overflow-auto py-1 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2 gap-2 lg:gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center bg-white rounded-2xl p-2 max-md:max-w-[230px] max-md:flex-shrink-0 lg:p-6 shadow-md hover:shadow-xl transition-all border border-base-200"
            >
              <div className="sm:w-14 w-10 sm:h-14 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-lg mb-4">
                {step.id}
              </div>
              <h3 className="md:text-base text-sm font-semibold text-base-content mb-2">
                {step.title}
              </h3>
              <p className=" text-xs md:text-sm text-base-content/70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="md:mt-12 mt-4 bg-base-200 rounded-2xl p-6 shadow-inner">
          <h3 className=" text-sm sm:text-base md:text-lg font-semibold text-primary mb-4">
            Tips for Winning Auction:
          </h3>
          <ul className="list-disc list-inside space-y-2 text-xs md:text-sm text-base-content/80">
            {tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
