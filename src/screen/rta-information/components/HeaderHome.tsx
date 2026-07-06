"use client";
import { SectionWrapper } from "@/components/comman";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const HeaderHome = () => {
  const [state, setState] = useState("");
  const [rtoCode, setRtoCode] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Sample RTO data (you can replace with API later)
  const rtoInfo = {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Transport_icon.svg/1024px-Transport_icon.svg.png",
    stateName: "Maharashtra",
    cityName: "Pune",
    address: "RTO Office, Shivajinagar, Pune, Maharashtra, 411005",
    phone: "+91-2025608000",
    email: "pune-rto@rta.gov.in",
  };

  const handleInputChange = (val: string, type: string) => {
    if (type === "state") setState(val);
    if (type === "rto") setRtoCode(val.toUpperCase());

    // Hide validation error when user starts typing
    if (val.trim().length > 0 && showValidationError) {
      setShowValidationError(false);
    }
  };

  const handleSearch = () => {
    if (!state && !rtoCode) {
      setShowValidationError(true);
      return;
    }

    setShowValidationError(false);
    setIsSearching(true);

    // Simulate API call delay
    setTimeout(() => {
      setIsSearching(false);
      setShowModal(true);
    }, 800);
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowModal(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);
  const router = useRouter();

    const handleRedirectRTO = () => {
        router.push("/rta-information/Rto-code");
    };
  return (
    <div className="md:my-6">
      <SectionWrapper className="max-md:!m-0">
        <div className="grid md:grid-cols-2 gap-2 md:gap-10 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-3">
                ✦ RTA Information
              </span>
              <h2 className="lg:text-4xl md:text-2xl text-xl font-bold bg-gradient-to-r from-primary to-blue-900 bg-clip-text text-transparent mb-1 md:mb-3">
                Regional Transport Authority
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 mb-2 max-md:hidden md:mb-5">
                Get RTO details quickly and easily
              </h3>
              <p className="text-gray-600 mb-2 md:mb-4 leading-relaxed max-md:hidden">
                The RTA/RTO plays a crucial role in managing vehicle-related services
                including registration, license issuance, permits, tax collection, and
                enforcement of transport regulations.
              </p>
              <p className="text-gray-600 mb-0 md:mb-6 leading-relaxed max-sm:text-sm">
                Simply enter your RTO code or select your state to instantly access
                complete details of your regional RTO office.
              </p>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 max-lg:hidden">
              <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Key RTA Services
              </h4>
              <ul className="space-y-2">
                {[
                  "Vehicle registration and ownership transfer",
                  "Driving license issuance and renewal",
                  "NOC, permits, and duplicate RC services",
                  "Road safety and traffic rule enforcement"
                ].map((service, index) => (
                  <li key={index} className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 mt-6 max-lg:hidden">
              <button className="btn px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-800 border-0 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                RTA Work & Fee Structure »
              </button>
              <button onClick={handleRedirectRTO} className="btn px-5 py-3 border border-blue-600 text-blue-700 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                RTA Codes by Region »
              </button>
            </div>
          </div>

          {/* Right Form with Enhanced Input Design */}
          <div className="card bg-white shadow md:shadow-lg  p-2 sm:p-4 md:p-8 rounded-2xl border border-gray-200 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[#20569c]"></div>

            <div className="flex items-center mb-3 sm:mb-8">
              <div className="bg-[#20569c] p-1 sm:p-3 rounded-xl mr-4 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="sm:text-2xl text-xl font-bold text-[#20569c]">
                Find RTO Details
              </h3>
            </div>

            <div className="space-y-6">

              {/* RTO Code Input - Enhanced Design */}
              <div className="form-control">
                <label className="label p-0 mb-2">
                  <span className="label-text font-medium text-gray-700 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#20569c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Enter RTO Code
                  </span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full  p-3 sm:p-4 border border-gray-300 rounded-xl focus:border-[#20569c] focus:ring-2 focus:ring-blue-100 transition-all duration-200 uppercase shadow-sm"
                    placeholder="e.g. HR21, MH12, DL01, KA05"
                    value={rtoCode}
                    onChange={(e) => handleInputChange(e.target.value, "rto")}
                    maxLength={4}
                  />
                  <div className="absolute bottom-3 right-3 bg-blue-50 text-[#20569c] text-xs font-medium px-2 py-1 rounded-md">
                    {rtoCode.length}/4
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-2 ml-1 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-[#20569c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Enter the 2-4 character RTO code
                </div>
              </div>

              {/* Divider with OR text */}
              <div className="relative flex items-center justify-center my-4">
                <div className="border-t border-gray-700 w-full"></div>
                <span className="absolute bg-white px-3 text-gray-500 font-medium">OR</span>
              </div>
              {/* State Selection - Enhanced Design */}
              <div className="form-control flex gap-4">
                <div className=" w-full">
                  <label className="label p-0 mb-2">
                    <span className="label-text font-medium text-gray-700 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#20569c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Select State
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white focus:border-[#20569c] focus:ring-2 focus:ring-blue-100 transition-all duration-200 appearance-none shadow-sm"
                      value={state}
                      onChange={(e) => handleInputChange(e.target.value, "state")}
                    >
                      <option value="" disabled>Choose your state</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                      <svg className="w-5 h-5 text-[#20569c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className=" w-full">
                  <label className="label p-0 mb-2">
                    <span className="label-text font-medium text-gray-700 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#20569c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Select RTO Code
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white focus:border-[#20569c] focus:ring-2 focus:ring-blue-100 transition-all duration-200 appearance-none shadow-sm"
                      value={state}
                      onChange={(e) => handleInputChange(e.target.value, "state")}
                    >
                      <option value="" disabled>Choose RTO Code</option>
                      <option value="Maharashtra">HR-16 Bhiwani</option>
                      <option value="Delhi">HR-21 Hansi</option>
                      <option value="Karnataka">HR-39 Hisar</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                      <svg className="w-5 h-5 text-[#20569c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Validation message */}
              {showValidationError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center text-sm animate-pulse">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Please enter either State or RTO Code to search
                </div>
              )}

              {/* Submit Button */}
              <div className="form-control mt-8">
                <button
                  className="btn w-full bg-[#20569c] border-0 text-white text-lg font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                  onClick={handleSearch}
                  disabled={!state && !rtoCode}
                >
                  {isSearching ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Searching...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      Search RTO Details
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Modal */}
      {showModal &&
        createPortal(
          <div className="modal modal-open animate-fade-in">
            <div className="modal-box max-w-md p-0 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-5 text-white">
                <h3 className="text-xl font-bold">RTO Office Details</h3>
                <button
                  className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-white"
                  onClick={() => setShowModal(false)}
                >
                  ✕
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <img
                      src={rtoInfo.image}
                      alt="RTO"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">{rtoInfo.stateName}</h4>
                    <p className="text-blue-600 font-medium">{rtoInfo.cityName}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-700">{rtoInfo.address}</span>
                  </div>

                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-700">{rtoInfo.phone}</span>
                  </div>

                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700">{rtoInfo.email}</span>
                  </div>
                </div>
                <div className="modal-action mt-6">
                  <button
                    className="btn btn-wide bg-blue-600 border-0 text-white hover:bg-blue-700"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>

            {/* Backdrop */}
            <div className="modal-backdrop" onClick={() => setShowModal(false)}></div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default HeaderHome;