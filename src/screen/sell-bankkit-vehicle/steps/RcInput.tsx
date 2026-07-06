import React, { useState } from "react";
import { FaArrowCircleRight } from "react-icons/fa";
import { MdGTranslate } from "react-icons/md";
import { RippleButton } from "@/components/ui/button";
import { VehicleDetails } from "../SellBankkitVehicle";

type Props = {
  onNext: () => void;
  formData: {
    rc?: string;
    vehicleDetails?: VehicleDetails;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      rc?: string;
      vehicleDetails?: VehicleDetails;
    }>
  >;
};

const STEPS_CONTENT = {
  hi: [
    {
      title: "1. गाड़ी का नंबर डालें -",
      content:
        "सबसे पहले अपनी गाड़ी का रजिस्ट्रेशन नंबर भरें ताकि उसकी सही जानकारी मिल सके।",
    },
    {
      title: "2. गाड़ी की जानकारी भरें -",
      content: `• Odometers\n• Locations`,
    },
    {
      title: "3. कीमत तय करें -",
      content: `अपनी गाड़ी की मांग के अनुसार उचित कीमत डालें और पोस्ट करें। आपकी गाड़ी GadiyaHub पर बिल्कुल फ्री में लिस्ट हो जाएगी!`,
    },
    {
      title: "4. फोटो और वीडियो अपलोड करें -",
      content: `साफ और अच्छी क्वालिटी वाली तस्वीरें और वीडियो अपलोड करें ताकि खरीदार को सही जानकारी मिल सके।`,
    },
    {
      title: "5. विवरण (Descriptions) -",
      content: `✔ स्क्रैचलेस बॉडी, बिल्कुल नई जैसी\n✔ ट्यूबलेस टायर - 80% कंडीशन में\n✔ इंजन सील है, बिना किसी दिक्कत के\n✔ शानदार माइलेज – 40+ KMPL\n✔ हमेशा शोरूम सर्विसिंग करवाई गई है`,
    },
  ],
  en: [
    {
      title: "1. Enter Vehicle Number -",
      content:
        "First, enter your vehicle's registration number to fetch accurate details.",
    },
    {
      title: "2. Fill Vehicle Details -",
      content: `• Odometers\n• Locations`,
    },
    {
      title: "3. Set Price -",
      content: `Set a reasonable price according to your demand and post it. Your vehicle will be listed on GadiyaHub for free!`,
    },
    {
      title: "4. Upload Photos & Videos -",
      content: `Upload clean and high-quality pictures and videos so that the buyer gets a clear view.`,
    },
    {
      title: "5. Add Descriptions -",
      content: `✔ Scratchless body, like new\n✔ Tubeless tyres – 80% condition\n✔ Sealed engine, no issues\n✔ Excellent mileage – 40+ KMPL\n✔ Always showroom serviced`,
    },
  ],
};

export default function RcInput({ onNext, formData, setFormData }: Props) {
  const [rc, setRc] = useState<string>(formData.rc || "");
  const [error, setError] = useState("");
  const [lang, setLang] = useState<"hi" | "en">("hi");
  // Format input like HR-21-AA-1234
  const formatRcInput = (value: string) => {
    const cleaned = value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    let state = "",
      district = "",
      series = "",
      number = "";

    for (let i = 0; i < cleaned.length; i++) {
      const char = cleaned[i];
      if (state.length < 2 && /[A-Z]/.test(char)) {
        state += char;
      } else if (
        state.length === 2 &&
        district.length < 2 &&
        /[0-9]/.test(char)
      ) {
        district += char;
      } else if (
        state.length === 2 &&
        district.length === 2 &&
        series.length < 3 &&
        /[A-Z]/.test(char)
      ) {
        series += char;
      } else if (
        state.length === 2 &&
        district.length === 2 &&
        number.length < 4 &&
        /[0-9]/.test(char)
      ) {
        number += char;
      }
    }

    let result = state;
    if (district) result += `-${district}`;
    if (series) result += `-${series}`;
    if (number) result += `-${number}`;

    return result;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRcInput(e.target.value);
    setRc(formatted);
  };

  const handleSearch = () => {
    const cleanValue = rc.replace(/-/g, "");
    const isValid = /^[A-Z]{2}[0-9]{2}([A-Z]{1,3})?[0-9]{4}$/.test(cleanValue);

    if (!isValid) {
      setError("Please enter a valid RC number.");
      return;
    }

    setError("");

    const dummyData: VehicleDetails = {
      owner: "Sumit Jaat",
      registrationNumber: cleanValue,
      vehicleName: "Mahindra Thar LX 4x4",
      fuel: "Diesel",
      insurance: "Valid till Dec 2026",
      fitness: "Valid till 2028",
      rcStatus: "Valid",
      chassis: "MH4TR9TYU2763",
    };

    setFormData((prev) => ({
      ...prev,
      rc: cleanValue,
      vehicleDetails: dummyData,
    }));
    onNext();
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-white sm:p-6 p-3 rounded-xl shadow-sm border border-gray-300">
      {/* Left: Timeline Steps Guide */}
      <div className="order-2">
        <div className="sm:mb-4 mb-2 flex justify-between items-center">
          <h3 className="font-bold sm:text-base text-sm text-primary">
            {lang === "hi"
              ? "गाड़ियां बेचने का आसान तरीका"
              : "Easy Way to Sell Your Vehicle"}
          </h3>

          <div className="flex items-center gap-2 text-sm">
            <MdGTranslate className="text-xl text-primary" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as "hi" | "en")}
              className="border border-gray-300 bg-white rounded sm:px-2 py-1 text-sm"
            >
              <option value="hi">हिंदी</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <div className="relative border-l-4 border-primary pl-4 space-y-4">
          {STEPS_CONTENT[lang].map((step, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[28px] top-1 w-5 h-5 rounded-full bg-primary border-4 border-white shadow"></div>
              <div className="border-b border-gray-200 bg-white sm:p-4 p-2 sm:text-sm text-xs whitespace-pre-line leading-relaxed">
                <b className="text-primary">{step.title}</b>
                <br />
                {step.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Input Form */}
      <div className="space-y-4 sm:border border-gray-300 bg-white sm:shadow-sm sm:p-4 rounded-xl order-1">
        <h3 className="text-[20px] font-extrabold mb-4 text-primary relative inline-block">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Sell Bank-kit Vehicle
          </span>
          <p className="text-sm text-gray-500 font-medium">
            Sell Bankkit Vehicle And Get The Best Price.
          </p>
          <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
        </h3>

        <div className="mt-4">
          <label className="block text-base font-semibold text-gray-500 mb-2">
            Registration Number (RC)
          </label>
          <div className="flex flex-col gap-4">
            <input
              value={rc}
              onChange={handleChange}
              placeholder="HR-21-AA-0000"
              className="input input-md w-full font-semibold shadow text-primary placeholder:text-gray-400 focus:outline-0 py-2 focus:border-primary"
            />
            {error && <p className="text-error text-sm mt-1">{error}</p>}
            <RippleButton onClick={handleSearch} className="w-full">
              Next <FaArrowCircleRight />
            </RippleButton>
          </div>
          <div className="flex flex-col gap-4 mt-12">
            <div className=" flex gap-3 items-center">
              <span className="w-12 bg-white rounded-full shadow-md border border-gray-200 p-2 h-12 place-content-center">
                <img src="/assets/ic_sell/best-price.svg" alt="sell-icon" />
              </span>{" "}
              <p className="text-primary sm:text-sm text-xs">
                Get The Best Price for Your Vehicles.
              </p>
            </div>
            <div className=" flex gap-3 items-center">
              <span className="w-12 bg-white rounded-full shadow-md border border-gray-200 p-2 h-12 place-content-center">
                <img src="/assets/ic_sell/sell-from-home.svg" alt="sell-icon" />
              </span>{" "}
              <p className="text-primary sm:text-sm text-xs">
                Sell Vehicle From Home.
              </p>
            </div>
            <div className=" flex gap-3 items-center">
              <span className="w-12 bg-white rounded-full shadow-md border border-gray-200 p-2 h-12 place-content-center">
                <img src="/assets/ic_sell/verify-buyer.svg" alt="sell-icon" />
              </span>{" "}
              <p className="text-primary sm:text-sm text-xs">
                Verified Vehicles Buyers.
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-5 leading-7">
            {lang === "hi"
              ? `GadiyaHub ऐप और वेबसाइट पर आप हर तरह की गाड़ियां जैसे स्कूटी, मोटरसाइकिल, कार, जीप, स्कूल बस, ट्रैक्टर, ट्रक, पिकअप और कंस्ट्रक्शन उपकरण आदि बेचने के लिए पोस्ट कर सकते हैं।`
              : `On the GadiyaHub app and website, you can post all types of vehicles like scooters, bikes, cars, jeeps, school buses, tractors, trucks, pickups, and construction equipment for sale.`}
          </p>
        </div>
      </div>
    </div>
  );
}
