export const categorySubcategoryMap: Record<string, string[]> = {
  "Two Wheeler": ["Bike", "Scooter"],
  "Three Wheelers": ["Passenger", "Loading", "E-Rickshaw"],
  "Four wheeler": ["SUV", "Hatch Back", "Sedan", "MUV", "Luxury"],
  "Commercial Vehicle(CV)": ["HCV", "LCV", "SCV", "Tipper", "Tractor Trailer"],
  "Tractor": ["Tractor"],
  "Bus": [
    "School Bus",
    "Tourister Bus",
    "Bus Chassis",
    "Ambulance",
    "Mini Bus",
    "Delivery Van",
    "Traveller",
  ],
  "Construction Equipment(CE)": [
    "Roller",
    "Backhoe Loaders",
    "Excavators",
    "Compactors",
    "Dozers",
  ],
  "Hybrid": [ "SUV", "MUV", "Sedan"],
};

export const electricSubcategoryMap: Record<string, string[]> = {
  "E-Rickshaw": ["Passenger", "Loading"],
  "E-Scooter": ["E-Scooter", "E-Bike"],
  "Electric Cars": ["SUV", "Hatch Back", "Sedan", "Micro Car", "MUV"],
  "Electric Bus": ["Electric Bus"],
  "Electric Tractor": [],
  "Electric Commercial Vehicle": ["Electric Commercial Vehicle"],
};
