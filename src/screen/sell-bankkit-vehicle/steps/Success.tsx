"use client";
import { useEffect, useState } from "react";
import { RippleButton } from "@/components/ui/button";
import Confetti from "react-confetti";
import { FaCheckCircle, FaInfoCircle } from "react-icons/fa";
import { FaHandshake, FaUserTag } from "react-icons/fa6";

export default function Success() {
  const [sellToDealer, setSellToDealer] = useState(false);
  const [sellToCustomer, setSellToCustomer] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    // Set window size on mount
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    // Update on resize
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
     <Confetti width={windowSize.width} height={windowSize.height} className="w-full"  numberOfPieces={800}
  recycle={false} />
      <div className="relative min-h-[75vh] text-center bg-white rounded-lg px-1 space-y-2 flex flex-col justify-center sm:space-y-6 sm:px-4 text-white">
        <div className="flex items-center flex-col gap-2">
          <FaCheckCircle className="text-success drop-shadow-2xl text-3xl sm:text-6xl text-center" />
          <h1 className="sm:text-3xl text-lg font-bold text-success">Congratulations!</h1>
          <p className="sm:text-lg text-sm max-w-xl text-primary">
            Your vehicle listing has been submitted successfully.
            <br className="max-sm:hidden" />
            Our team is reviewing your submission and it will be approved within
            <strong className="block">1 hour.</strong>
          </p>
        </div>

        {/* Sell Option Heading */}
        <div className="text-white mt-4 sm:mt-8">
          <h2 className="sm:text-xl text-sm font-semibold sm:text-start mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent text-center place-items-center">
            Where would you like to sell your vehicle?
             <span className="block h-1 w-5 mt-2 rounded-full bg-gradient-to-r from-secondary to-primary"></span>
          </h2>

          {/* Option Cards */}
          <div className="flex gap-4 items-center justify-center max-[380px]:justify-start overflow-auto text-left">
            <label
              className={`cursor-pointer whitespace-nowrap flex flex-col sm:gap-3 gap-2 sm:p-4 p-2 border-2 rounded-lg shadow-md transition-all ${
                sellToDealer
                  ? "border-primary bg-white/50"
                  : "border-primary/50 bg-white"
              }`}
            >
              <div className="flex sm:gap-3 gap-2 items-center">
                <input
                  type="checkbox"
                  checked={sellToDealer}
                  onChange={() => setSellToDealer(!sellToDealer)}
                  className="checkbox checkbox-primary self-start"
                />
                {/* Heading */}
                <div className="flex items-center gap-2">
                  <FaHandshake className="text-2xl text-primary" />
                  <h3 className="font-semibold sm:text-lg text-sm text-primary">
                    Sell to Dealer
                  </h3>
                </div>
              </div>

              {/* Badge & Time */}
              <div className="flex justify-center">
                <div className="rounded-full bg-primary text-white text-xs sm:text-sm px-4 py-1 font-semibold">
                  Within 24 Hours
                </div>
              </div>

              <hr className="border-primary my-2" />

              {/* Additional Info */}
              <div className="">
                <h4 className="font-semibold text-primary max-sm:text-sm">Why Dealer?</h4>
                <ul className="list-disc list-inside text-xs sm:text-sm text-primary mt-1 space-y-1">
                  <li>Quick vehicle pickup</li>
                  <li>Instant payment transfer</li>
                  <li>No documentation hassle</li>
                  <li>Verified & trusted dealers</li>
                </ul>
              </div>
            </label>
            <label
              className={`cursor-pointer whitespace-nowrap flex flex-col sm:gap-3 gap-2 sm:p-4 p-2 border-2 rounded-lg bg-white shadow-md transition-all ${
                sellToCustomer
                  ? "border-primary bg-white/50"
                  : "border-primary/50 bg-white"
              }`}
            >
              <div className="flex sm:gap-3 gap-2 items-center">
                <input
                  type="checkbox"
                  checked={sellToCustomer}
                  onChange={() => setSellToCustomer(!sellToCustomer)}
                  className="checkbox checkbox-primary self-start"
                />
                {/* Heading */}
                <div className="flex items-center gap-2">
                  <FaUserTag className="sm:text-lg text-sm text-primary" />
                  <h3 className="font-semibold text-sm text-primary">
                    Sell to Customer
                  </h3>
                </div>
              </div>

              {/* Badge & Time */}
              <div className="flex justify-center">
                <div className="rounded-full bg-primary text-white text-xs sm:text-sm px-4 py-1 font-semibold">
                  Upto 7 Days
                </div>
              </div>

              <hr className="border-primary my-2" />

              {/* Additional Info */}
              <div className="">
                <h4 className="font-semibold text-primary max-sm:text-sm">Why Customer?</h4>
                <ul className="list-disc text-primary list-inside text-xs sm:text-sm mt-1 space-y-1">
                  <li>Get better resale value</li>
                  <li>Full control of deal</li>
                  <li>Direct communication</li>
                  <li>Reach thousands of buyers</li>
                </ul>
              </div>
            </label>
          </div>
        </div>

        {/* CTA */}
        <RippleButton
          className="btn btn-primary mt-6"
          onClick={() => (window.location.href = "/")}
        >
          Go to Home
        </RippleButton>
      </div>
    </>
  );
}