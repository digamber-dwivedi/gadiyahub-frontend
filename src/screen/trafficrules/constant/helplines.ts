import { Helpline } from "../type";

export const helplines: Helpline[] = [
  {
    service: "All India Emergency Number",
    number: "112",
    details: "Police, Ambulance, Fire – single emergency number",
    color: "error", 
  },
  {
    service: "Police",
    number: "100",
    details: "Road crime, accident, traffic control",
    color: "info",
  },
  {
    service: "Fire",
    number: "101",
    details: "Fire or explosion incidents on road",
    color: "warning",
  },
  {
    service: "Ambulance",
    number: "108",
    details: "Accident / medical emergency",
    color: "success",
  },
  {
    service: "Road Accident Helpline (NHAI)",
    number: "1033 / 1073",
    details: "Accidents / road blockage on National Highways",
    color: "primary",
  },
  {
    service: "Traffic Police (Local)",
    number: "City-wise different",
    details: "Example: Delhi – 1095, Mumbai – 103",
    color: "secondary",
  },
  {
    service: "Women Helpline (Travel Safety)",
    number: "1091 / 181",
    details: "Women’s safety during travel",
    color: "accent",
  },
  {
    service: "Child Helpline",
    number: "1098",
    details: "Safety of children",
    color: "info",
  },
  {
    service: "Disaster Management",
    number: "1070",
    details: "Road accident / flood / disaster management",
    color: "error",
  },
  {
    service: "All India Tourism Helpline",
    number: "1363",
    details: "Safety and assistance for tourists",
    color: "success",
  },
];
