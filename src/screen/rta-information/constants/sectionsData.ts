import { SectionData } from "../type";

export const sectionsData: Omit<SectionData, "image">[] = [
  {
    title: "Registration Certificate (RC) – Details & Importance",
    description: `A Registration Certificate (RC) is an official document issued by the Regional Transport Authority (RTA). It proves that the vehicle is legally registered under the Motor Vehicles Act. The RC includes important information such as the registration number, chassis number, engine number, fuel type, and the owner’s details. Every vehicle owner must keep the RC valid and updated to meet legal requirements. When a vehicle is sold or purchased, it is compulsory to transfer the RC to the new owner’s name. The RC is also required when applying for permits, renewing insurance, cancelling or adding hypothecation, or renewing a fitness certificate. Without a valid RC, you cannot prove the ownership of your vehicle and you may face legal issues.`,
    buttons: [
      {
        text: "View Complete RC Details »",
        link: "/rta-information/rc-docs",
        type: "primary",
      },
    ],
  },
  {
    title: "Insurance Kyu jaruri h ? – Details",
    description: `Vehicle insurance is mandatory for every type of vehicle, whether new or used, including cars, bikes, trucks, buses, and tractors. Driving without valid insurance is illegal, and you may face fines or penalties from the RTA or traffic police. Insurance is important because it provides financial protection in case of accidents, theft, natural disasters, or damages caused to third parties. Apart from protection, insurance is also required for many official processes such as vehicle ownership transfer, getting a No Objection Certificate (NOC), applying for permits, or managing hypothecation details. Having valid insurance gives you peace of mind, as it ensures both legal compliance and financial safety on the road.`,
    buttons: [
      {
        text: "View Complete Insure Details »",
        link: "/rta-information/insurance-docs",
        type: "primary",
      },
    ],
    reverse: true,
  },
  {
    title: "Pollution Under Control (PUC) Certificate – Details",
    description: `A Pollution Under Control (PUC) certificate is an official document that confirms your vehicle meets government standards for pollution and emissions. This certificate is issued after a pollution test and its validity depends on the fuel type of the vehicle. Keeping a valid PUC is mandatory for many RTA-related works such as vehicle transfer, applying for NOCs, renewing permits, cancelling or adding hypothecation, and getting a fitness certificate. Without a valid PUC, your vehicle may attract fines or penalties and it will not be considered legally roadworthy. The PUC is not just a legal requirement but also plays a key role in road safety and protecting the environment.`,
    buttons: [
      {
        text: "View Complete PUC Details »",
        link: "/rta-information/puc-docs",
        type: "primary",
      },
    ],
  },
];
