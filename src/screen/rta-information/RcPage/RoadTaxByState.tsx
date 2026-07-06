"use client"
import { SectionWrapper } from '@/components/comman';
import React, { useState } from 'react';
import { FaSearch, FaChevronDown, FaTimes, FaCar, FaMoneyBillWave, FaMapMarkerAlt } from 'react-icons/fa';
interface State {
  name: string;
  colorClasses: string;
  iconColor: string;
  taxSlabs: string[];
}

const allStates = [
  {
    name: "Haryana",
    colorClasses: "bg-green-100 border-green-300 text-green-700",
    iconColor: "text-green-500",
    taxSlabs: ["upto 5 lakhs → 4%", "5–15 lakhs → 7%", "above 15 lakhs → 9%"],
  },
  {
    name: "Delhi",
    colorClasses: "bg-red-100 border-red-300 text-red-700",
    iconColor: "text-red-500",
    taxSlabs: ["upto 6 lakhs → 5%", "6–20 lakhs → 8%", "above 20 lakhs → 10%"],
  },
  {
    name: "Goa",
    colorClasses: "bg-amber-100 border-amber-300 text-amber-700",
    iconColor: "text-amber-500",
    taxSlabs: ["upto 4 lakhs → 3%", "4–18 lakhs → 7%", "above 18 lakhs → 12%"],
  },
  {
    name: "Gujrat",
    colorClasses: "bg-emerald-100 border-emerald-300 text-emerald-700",
    iconColor: "text-emerald-500",
    taxSlabs: ["upto 5 lakhs → 5%", "5–15 lakhs → 8%", "above 15 lakhs → 11%"],
  },
  {
    name: "Dadra & Nagar Haveli",
    colorClasses: "bg-lime-100 border-lime-300 text-lime-700",
    iconColor: "text-lime-500",
    taxSlabs: ["upto 3 lakhs → 3%", "3–12 lakhs → 6%", "above 12 lakhs → 9%"],
  },
  {
    name: "Karnataka",
    colorClasses: "bg-green-100 border-green-300 text-green-700",
    iconColor: "text-green-500",
    taxSlabs: ["upto 5 lakhs → 4%", "5–18 lakhs → 7%", "above 18 lakhs → 10%"],
  },
  {
    name: "Kerala",
    colorClasses: "bg-red-100 border-red-300 text-red-700",
    iconColor: "text-red-500",
    taxSlabs: ["upto 6 lakhs → 5%", "6–22 lakhs → 9%", "above 22 lakhs → 12%"],
  },
  {
    name: "Andhra Pradesh",
    colorClasses: "bg-amber-100 border-amber-300 text-amber-700",
    iconColor: "text-amber-500",
    taxSlabs: ["upto 4 lakhs → 4%", "4–16 lakhs → 7%", "above 16 lakhs → 10%"],
  },
  {
    name: "Bihar",
    colorClasses: "bg-emerald-100 border-emerald-300 text-emerald-700",
    iconColor: "text-emerald-500",
    taxSlabs: ["upto 5 lakhs → 3%", "5–14 lakhs → 7%", "above 14 lakhs → 10%"],
  },
  {
    name: "Assam",
    colorClasses: "bg-lime-100 border-lime-300 text-lime-700",
    iconColor: "text-lime-500",
    taxSlabs: ["upto 3 lakhs → 4%", "3–12 lakhs → 8%", "above 12 lakhs → 11%"],
  },
  {
    name: "Maharashtra",
    colorClasses: "bg-blue-100 border-blue-300 text-blue-700",
    iconColor: "text-blue-500",
    taxSlabs: ["upto 5 lakhs → 5%", "5–20 lakhs → 8%", "above 20 lakhs → 12%"],
  },
  {
    name: "Tamil Nadu",
    colorClasses: "bg-purple-100 border-purple-300 text-purple-700",
    iconColor: "text-purple-500",
    taxSlabs: ["upto 4 lakhs → 4%", "4–15 lakhs → 7%", "above 15 lakhs → 11%"],
  },
  {
    name: "West Bengal",
    colorClasses: "bg-indigo-100 border-indigo-300 text-indigo-700",
    iconColor: "text-indigo-500",
    taxSlabs: ["upto 5 lakhs → 5%", "5–18 lakhs → 9%", "above 18 lakhs → 13%"],
  },
  {
    name: "Punjab",
    colorClasses: "bg-pink-100 border-pink-300 text-pink-700",
    iconColor: "text-pink-500",
    taxSlabs: ["upto 6 lakhs → 5%", "6–20 lakhs → 8%", "above 20 lakhs → 10%"],
  },
  {
    name: "Rajasthan",
    colorClasses: "bg-orange-100 border-orange-300 text-orange-700",
    iconColor: "text-orange-500",
    taxSlabs: ["upto 4 lakhs → 4%", "4–14 lakhs → 7%", "above 14 lakhs → 9%"],
  },
  {
    name: "Madhya Pradesh",
    colorClasses: "bg-cyan-100 border-cyan-300 text-cyan-700",
    iconColor: "text-cyan-500",
    taxSlabs: ["upto 5 lakhs → 5%", "5–17 lakhs → 8%", "above 17 lakhs → 11%"],
  },
  {
    name: "Odisha",
    colorClasses: "bg-emerald-100 border-emerald-300 text-emerald-700",
    iconColor: "text-emerald-500",
    taxSlabs: ["upto 3 lakhs → 3%", "3–12 lakhs → 6%", "above 12 lakhs → 10%"],
  },
  {
    name: "Chhattisgarh",
    colorClasses: "bg-teal-100 border-teal-300 text-teal-700",
    iconColor: "text-teal-500",
    taxSlabs: ["upto 5 lakhs → 4%", "5–15 lakhs → 7%", "above 15 lakhs → 10%"],
  },
  {
    name: "Jharkhand",
    colorClasses: "bg-purple-100 border-purple-300 text-purple-700",
    iconColor: "text-purple-500",
    taxSlabs: ["upto 4 lakhs → 4%", "4–14 lakhs → 8%", "above 14 lakhs → 12%"],
  },
  {
    name: "Uttar Pradesh",
    colorClasses: "bg-blue-100 border-blue-300 text-blue-700",
    iconColor: "text-blue-500",
    taxSlabs: ["upto 6 lakhs → 5%", "6–20 lakhs → 8%", "above 20 lakhs → 10%"],
  },
];

const RoadTaxByState = () => {
  const [viewAll, setViewAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<State | null>(null);

  const filteredStates = allStates.filter(state =>
    state.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayedStates = viewAll ? filteredStates : filteredStates.slice(0, 10);

  return (
    <SectionWrapper className="!bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
      <div className="text-center mb-4 sm:mb-10">
        <div className="flex items-center justify-center mb-3">
          <FaCar className="text-primary text-3xl mr-3" />
          <h2 className="lg:text-4xl text-lg sm:text-2xl font-bold bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent">
            Road Tax <span className="text-primary">By State</span>
          </h2>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
          Road tax is calculated based on showroom price and each state has its fixed percentage.
        </p>

        <div className="mt-4 sm:mt-6 max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search states..."
              className="block w-full pl-10 !outline-0 pr-3 py-3 border border-gray-300 rounded-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-6">
        {displayedStates.map((state, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl shadow-md overflow-hidden border-t-4 ${state.colorClasses} transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer`}
            onClick={() => setSelectedState(state)}
          >
            <div className="sm:p-5 p-2">
              <div className="flex items-center mb-3">
                <FaMapMarkerAlt className={`text-lg mr-2 ${state.iconColor}`} />
                <h3 className={`font-bold text-sm sm:text-lg ${state.colorClasses.split(' ')[2]}`}>
                  {state.name}
                </h3>
              </div>
              <ul className="text-gray-600 text-sm space-y-2">
                {state.taxSlabs.map((slab, idx) => (
                  <li key={idx} className="flex items-start max-sm:text-xs">
                    <span className="inline-block w-2 h-2 rounded-full bg-gray-400 mt-1.5 mr-2"></span>
                    {slab}
                  </li>
                ))}
              </ul>
              <button className="mt-4 w-full py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center justify-center">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredStates.length === 0 && (
        <div className="text-center py-10">
          <FaSearch className="text-gray-300 text-4xl mx-auto mb-3" />
          <p className="text-gray-500">No states found matching your search.</p>
        </div>
      )}

      {!viewAll && filteredStates.length > 10 && (
        <div className="text-center mt-5 sm:mt-10">
          <button
            onClick={() => setViewAll(true)}
            className="px-4 sm:px-8 py-2 sm:py-3 bg-gradient-to-r from-primary to-primary text-white rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 font-medium flex items-center justify-center mx-auto"
          >
            View All States
            <FaChevronDown className="ml-2" />
          </button>
        </div>
      )}

      {selectedState && (
        <div className="fixed inset-0 bg-[#000000a3] bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setSelectedState(null)}
            >
              <FaTimes className="w-6 h-6" />
            </button>

            <div className="flex items-center mb-4">
              <FaMapMarkerAlt className={`text-xl mr-2 ${selectedState.iconColor}`} />
              <h3 className={`text-lg sm:text-2xl font-bold ${selectedState.colorClasses.split(' ')[2]}`}>
                {selectedState.name} Road Tax
              </h3>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex items-center mb-2">
                <FaMoneyBillWave className="text-gray-600 mr-2" />
                <h4 className="font-medium text-gray-700">Tax Slabs:</h4>
              </div>
              <ul className="space-y-2">
                {selectedState.taxSlabs.map((slab, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-gray-600 mt-1.5 mr-2"></span>
                    {slab}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-600 text-sm">
              Road tax rates vary by state and are calculated based on the ex-showroom price of the vehicle.
            </p>

            <button
              className="mt-6 w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center justify-center"
              onClick={() => setSelectedState(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default RoadTaxByState;
