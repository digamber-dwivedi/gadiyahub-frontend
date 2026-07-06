"use client"
import { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import { FaCheckCircle, FaMoneyBillWave, FaFileAlt } from "react-icons/fa";

interface DocumentItem {
  id: number;
  title: string;
  icon: string;
  items: string[];
  feeNote: string;
  fees: string[];
}

const documents: DocumentItem[] = [
  {
    id: 1,
    title: "Learning Licenses",
    icon: "📚",
    items: [
      "Age Proof (Birth Certificate / Aadhar / PAN)",
      "Address Proof (Aadhar / Voter ID / Utility Bill)",
      "ID Proof (Aadhar / Passport / PAN)",
      "Passport Photos",
      "Medical Certificate (40+ years only)",
      "Form No. 2",
    ],
    feeNote: "Fee may vary by state.",
    fees: [
      "Application Fee: ₹150 - 200",
      "Test Fee: ₹50 - 100",
    ],
  },
  {
    id: 2,
    title: "Permanent Licenses",
    icon: "🚗",
    items: [
      "Learning License is compulsory.",
      "Age Proof (Birth Certificate / Aadhar / PAN)",
      "Address Proof (Aadhar / Voter ID / Utility Bill)",
      "ID Proof (Aadhar / Passport / PAN)",
      "Passport Photos",
      "Form No. 4",
    ],
    feeNote: "Fee may vary by state.",
    fees: [
      "Application Fee: ₹200 - 500",
      "Driving Test Fee: ₹300 - 500",
      "Smart Card Fee: ₹200",
    ],
  },
  {
    id: 3,
    title: "Commercial Licenses",
    icon: "🚚",
    items: [
      "Learning License is compulsory.",
      "Age Proof (Birth Certificate / Aadhar / PAN)",
      "Address Proof (Aadhar / Voter ID / Utility Bill)",
      "ID Proof (Aadhar / Passport / PAN)",
      "Passport Photos",
      "Form No. 5 (Training Certificate from Driving School)",
      "Medical Certificate (Form 1a signed by authorised doctor)",
    ],
    feeNote: "Fee may vary by state.",
    fees: [
      "Application Fee: ₹500 - 700",
      "Driving Test Fee: ₹300 - 500",
      "Smart Card Fee: ₹200",
    ],
  },
  {
    id: 4,
    title: "International Licenses",
    icon: "✈️",
    items: [
      "Valid Permanent Driving License is required.",
      "Copy of Passport.",
      "Visa valid for the country you are visiting.",
      "Medical Certificate (Form 1a signed by authorised doctor if required)",
      "Form 4A",
      "Age Proof (Birth Certificate / Aadhar / PAN)",
      "Address Proof (Aadhar / Voter ID / Utility Bill)",
      "ID Proof (Aadhar / Passport / PAN)",
      "Passport Photos",
    ],
    feeNote: "Fee may vary by state.",
    fees: [
      "Application Fee: ₹1000 - 1500",
    ],
  },
];

const DocumentRequired = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [expandedCards, setExpandedCards] = useState<{ [key: number]: boolean }>({});

  const toggleExpand = (id: number) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <SectionWrapper className="rounded-2xl relative bg-cover bg-center bg-[url('/assets/ic_rta/bg-hsrp-info-section.png')]">
      <div className="text-center mb-4 lg:mb-12">
        <p className="text-sm text-primary uppercase font-semibold tracking-wider mb-2">
          Important Details
        </p>
        <h2 className="xl:text-4xl text-lg sm:text-xl lg:text-3xl font-bold text-primary mb-1 sm:mb-4">
          Documents Required for Licenses & Fees
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto"></div>
      </div>

      {/* Mobile Tabs */}
      <div className="md:hidden mb-3 sm:mb-8 px-1 sm:px-4">
        <div className="flex overflow-x-auto space-x-2 pb-2">
          {documents.map((doc, index) => (
            <button
              key={doc.id}
              onClick={() => setActiveTab(index)}
              className={`px-2 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === index
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 shadow-md'}`}
            >
              {doc.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 xl:gap-6">
        {documents.map((doc, index) => (
          <div
            key={doc.id}
            className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col
              ${!expandedCards[doc.id] ? 'max-h-[600px]' : ''}
              ${activeTab !== index ? 'hidden md:block' : ''}`}
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
              <div className="flex items-center gap-2">
                <div className="text-lg xl:text-2xl">{doc.icon}</div>
                <h3 className="xl:text-xl text-lg font-semibold">{doc.title}</h3>
              </div>
            </div>

            <div className="p-4 flex-grow">
              <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                <FaCheckCircle className="text-primary mr-2" />
                Required Documents
              </h4>
              <ul className="space-y-2 mb-4 text-gray-700 text-sm">
                {doc.items.slice(0, expandedCards[doc.id] ? doc.items.length : 4).map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>

              {doc.items.length > 4 && (
                <button
                  onClick={() => toggleExpand(doc.id)}
                  className="text-primary text-sm font-medium flex items-center mt-2 mb-4 cursor-pointer"
                >
                  {expandedCards[doc.id] ? 'Show less' : `Show ${doc.items.length - 4} more`}
                </button>
              )}

              <div className="border-t border-gray-100 pt-4 mt-4">
                <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                  <FaFileAlt className="text-primary mr-2" />
                  Fee Structure
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {doc.fees.map((fee, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>{fee}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-500 mt-2 italic">{doc.feeNote}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default DocumentRequired;
