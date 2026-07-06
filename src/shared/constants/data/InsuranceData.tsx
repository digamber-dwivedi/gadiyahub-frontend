import { FaRupeeSign } from "react-icons/fa";
import { GiCarWheel } from "react-icons/gi";
import { PiGlobeHemisphereEastFill } from "react-icons/pi";
import { BsCalendar2Date } from "react-icons/bs";

export const risksNotCovered = [
  "If the damage occur due to war, terror attacks, civil wars or nuclear attacks.",
  "If the policy is not valid. The policy must be renewed on time without any break. If the accident happens in between expiration of old policy and the renewal of new policy, the loss is not covered.",
  "If the driver is driving the vehicle under the influence of alcohol or drugs etc.",
  "If the vehicle is driven by the person without valid driving license.",
  "If the damage occurs due to violation of car manufacturing guidelines.",
  "If the damage occurs due to an accident done intentionally.",
  "If the claim is rejected by the insurance company. The insurance holder can appeal in the court within 12 months of the rejection.",
];

export const risksCovered = [
  "By fire explosion self ignition or lightning",
  "By house breaking or theft",
  "By riot and strike",
  "By earthquake",
  "By flood, typhoon, hurricane, storm",
  "By accidental exterior means",
  "By malicious act",
  "By landslide, rockslide",
];

export const CancellationInsurance = [
  {
    heading: "Policy Cancellation",
    points: [
      "The policy can be cancelled by insurance company. The company sends the seven days notice to the insurance holder. The insurance company will refund the premium for remaining period if there is no claim under the policy.",
      "A policy can be cancelled only after ensuring that the vehicle is insured with any other company. The original certificate of insurance must be submitted to the company.",
      "The insurance company should inform RTA (Regional Transport Authority) for such cancellation.",
    ],
  },
  {
    heading: "Double Insurance",
    points: [
      "If there are two insurance policies on the same vehicle by mistake, one policy may be cancelled. The later policy will be cancelled.",
      "If the policies are purchased from TWO DIFFERENT OFFICES of SAME insurance company then the later policy will be cancelled and the premium refund will be 100%.",
      "If two policies are purchased from TWO DIFFERENT INSURANCE COMPANIES then the later purchased policy will be cancelled and the refund of premium will be only for remaining period on the basis of proportion.",
    ],
  },
];

export const IMPORTANCEOFIRDA = [
  {
    points: [
      "All the insurance companies in India work under IRDA (Insurance Regulatory and Development Authority).",
      "It regulates the insurance sector in India and helps in its growth.",
      "It helps in protection of policyholders' rights.",
    ],
  },
  {
    heading: "Complaints Against Insurance Companies in IRDA",
    points: [
      "Yes, if you are not satisfied with the insurance company, then you can file a complaint against that company in IRDA.",
      "A) First of all, contact the Grievance Redressal Officer of the company.",
      "B) File the complaint in written form with other necessary documents.",
      "C) Take a written acknowledgement of the complaint mentioning the date of complaint.",
      "If you don’t get any satisfactory response within 15 days from the company, then you can file a complaint to IRDA against the insurance company.",
      "D) You can contact the Grievance Redressal Cell of the Consumer Affairs Department of IRDA.",
    ],
  },
  {
    points: [
      "Call on toll-free number: 155255 or 1800 4254 732.",
      "Email your complaint to: complaints@irda.gov.in",
      "After filling the form, send it to the following address by post or courier:",
      "CONSUMER AFFAIR DEPARTMENT",
      "INSURANCE REGULATORY AND DEVELOPMENT AUTHORITY",
      "3-5-817/818, UNITED INDIA TOWERS, 9TH FLOOR",
      "HYDERGUDA, BASHEERBHAG, HYDERABAD – 500029",
    ],
  },
];

export const premiumFactors = [
  {
    title: "Insured Declared Value (IDV)",
    description:
      "The IDV is the maximum sum assured fixed by the insurer that your insurer will provide if your vehicle is stolen or suffers total damage.",
    icon: <FaRupeeSign size={28} className="text-purple-700" />,
  },
  {
    title: "Cubic capacity (cc of engine)",
    description:
      "The cubic capacity of your vehicle's engine plays a significant role in determining the premium amount. Higher cc usually means higher premium.",
    icon: <GiCarWheel size={28} className="text-teal-600" />,
  },
  {
    title: "Geographical zones",
    description:
      "Your vehicle's location can affect the premium, as areas with higher risk factors (like theft or accidents) usually have higher premiums.",
    icon: <PiGlobeHemisphereEastFill size={28} className="text-indigo-700" />,
  },
  {
    title: "Vehicle manufacturing year",
    description:
      "Older vehicles might attract higher premiums due to the potential for more frequent repairs, while newer vehicles could have lower premiums.",
    icon: <BsCalendar2Date size={28} className="text-gray-700" />,
  },
];

export const claimProcedure = [
  {
    title: "Own Damage Claim",
    content:
      "Inform the insurance company and police as soon as possible. Donot remove the vehicle from the accident site without permission.If you have a cashless policy, park the vehicle at an authorized workshop for repairs",
  },
  {
    title: "Third Party Claim",
    content:
      "In case of injury to a third party, there is no claim limit. For property damage, the maximum claim limit is ₹7,50,000. Notify the insurance company and police immediately after the accident.",
  },
  {
    title: "Theft Claim",
    content:
      "File an FIR for the theft and inform the insurance company immediately. Submit all required documents, including the claim form and vehicle details. If the vehicle is not recovered, the amount will be paid within 7 days after approval.",
  },
  {
    title: "General Claim Procedure",
    content:
      "If you are a victim in an accident, gather all information about the insurance policy and notify the insurance holder. Ensure that all relevant details are shared with the insurance company.",
  },
];
