"use client"
import { SectionWrapper } from '@/components/comman';
import React, { useState } from 'react';
import { FaFileAlt, FaUser, FaCheck, FaInfoCircle, FaIdCard, FaReceipt, FaShieldAlt, FaCertificate, FaPhotoVideo } from 'react-icons/fa';

const dealerDocs = [
  "Form 20 – Application for vehicle registration",
  "Form 21 – Sales certificate",
  "Form 22 – Roadworthiness certificate",
  "Valid insurance certificate",
  "Temporary registration certificate (if applicable)",
  "Purchase invoice"
];

const customerDocs = [
  "PAN Card / Form 60 & 61 (if PAN is not available)",
  "Address Proof (Aadhar, Voter ID, Passport, Electricity Bill, Ration Card, etc.)",
  "ID Proof (Aadhar, Passport, Driving License, etc.)",
  "Passport-size photographs (3–4 copies)",
  "Pollution Under Control (PUC) Certificate (Some RTOs ask for this, mostly required after 1 year)"
];
const DocumentsForRC = () => {
  const [activeTab, setActiveTab] = useState('dealer');

  return (
    <SectionWrapper className=" mx-auto !border-0 !bg-white">
      {/* Header Section */}
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text mb-2 md:mb-4">
          Documents Required for RC
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto max-md:text-sm">
          Ensure you have all the necessary documents ready for a smooth vehicle registration process.
        </p>
      </div>

      {/* Tabs for Mobile View */}
      <div className="md:hidden flex justify-center mb-6">
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('dealer')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'dealer' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Dealer Docs
          </button>
          <button
            onClick={() => setActiveTab('customer')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'customer' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Your Docs
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Dealer Documents */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 ${activeTab === 'dealer' || !activeTab ? 'block' : 'hidden md:block'}`}>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 lg:p-6 border-b border-gray-100">
            <div className="flex items-center">
              <div className="bg-blue-100 p-2 lg:p-3 rounded-lg mr-2 lg:mr-4">
                <FaFileAlt className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className=" text-base sm:text-lg lg:text-xl font-semibold text-gray-800">Documents Provided by the Dealer</h3>
            </div>
          </div>
          <div className="p-3 sm:p-6">
            <ul className="space-y-4">
              {dealerDocs.map((doc, index) => (
                <li key={index} className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <FaCheck className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 max-lg:text-sm">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Customer Documents */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 ${activeTab === 'customer' || !activeTab ? 'block' : 'hidden md:block'}`}>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 lg:p-6 border-b border-gray-100">
            <div className="flex items-center">
              <div className="bg-purple-100 p-2 lg:p-3 rounded-lg mr-2 lg:mr-4">
                <FaUser className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className=" text-base sm:text-lg lg:text-xl font-semibold text-gray-800">Documents Required from Customers</h3>
            </div>
          </div>
          <div className="p-3 sm:p-6">
            <ul className="space-y-4">
              {customerDocs.map((doc, index) => (
                <li key={index} className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <FaCheck className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 max-lg:text-sm">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Additional Info */}
      <div className="md:mt-12 mt-6 bg-blue-50 rounded-2xl p-3 md:p-6 border border-blue-100">
        <div className="flex items-start">
          <div className="bg-blue-100 p-2 rounded-lg mr-2 sm:mr-4">
            <FaInfoCircle className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-2">Important Note</h4>
            <p className="text-primary text-xs sm:text-sm">Requirements may vary slightly by state. Always check with your local RTO for the most accurate and updated information.</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default DocumentsForRC;
