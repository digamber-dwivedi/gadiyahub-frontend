import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaTruck, FaCar, FaAmbulance, FaCertificate, FaShieldAlt } from "react-icons/fa";

const VehiclesRequireFitness: React.FC = () => {
  return (
    <SectionWrapper className="mx-auto md:!py-12 text-center rounded-2xl relative bg-cover bg-center bg-[url('/assets/ic_rta/bg-hsrp-section.png')] my-5 sm:my-10 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-primary to-purple-500"></div>
      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-blue-200 opacity-20"></div>
      <div className="absolute bottom-2 left-6 w-16 h-16 rounded-full bg-purple-200 opacity-20"></div>
      
      <div className="relative z-10">
        {/* Header section */}
        <div className="mb-8 lg:mb-12">
          <div className="inline-flex items-center justify-center mb-3 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <FaCertificate className="text-blue-500 mr-2" />
            <h3 className="text-sm font-semibold text-gray-700">Best Solutions</h3>
          </div>
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-primary mb-2">
            Vehicles that Require Fitness Certificate
          </h2>
          <div className="flex justify-center items-center space-x-2 mt-2">
            {[...Array(3)].map((_, i) => (
              <FaShieldAlt key={i} className="text-blue-400 text-xs" />
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="flex flex-wrap justify-center md:grid md:grid-cols-3 gap-4 lg:gap-8">
          {/* Commercial Vehicles Card */}
          <div className="card max-[425px]:!w-full max-md:w-[48%] border-t-3 border-primary sm:max-w-xs md:max-w-none bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
            <div className="card-body p-3 lg:p-6">
              <div className="flex justify-center mb-2 sm:mb-4">
                <div className="bg-blue-100 p-4 rounded-2xl group-hover:bg-blue-200 transition-colors duration-300">
                  <FaTruck className="text-primary text-2xl md:text-3xl lg:text-4xl" />
                </div>
              </div>
              <h3 className="card-title justify-center text-base sm:text-lg lg:text-xl font-bold text-primary mb-0">
                Commercial Vehicles
              </h3>
              <p className="text-gray-600 text-sm lg:text-base">
                Taxi, Auto, Bus, Truck, School Bus, E-Rickshaw, Transport Vehicle.
              </p>
            </div>
          </div>

          {/* Private Vehicles Card */}
          <div className="card max-[425px]:!w-full max-md:w-[48%] border-t-3 border-green-600 sm:max-w-xs md:max-w-none bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
            <div className="card-body p-3 lg:p-6">
              <div className="flex justify-center mb-2 sm:mb-4">
                <div className="bg-green-100 p-4 rounded-2xl group-hover:bg-green-200 transition-colors duration-300">
                  <FaCar className="text-green-600 text-2xl md:text-3xl lg:text-4xl" />
                </div>
              </div>
              <h3 className="card-title justify-center text-base sm:text-lg lg:text-xl font-bold text-green-700 mb-0">
                Private Vehicles
              </h3>
              <div className="space-y-1">
                <p className="text-gray-600 text-sm lg:text-base">
                  <span className="font-medium">Petrol:</span> 15 years after which fitness renewal is compulsory.
                </p>
                <p className="text-gray-600 text-sm lg:text-base">
                  <span className="font-medium">Diesel:</span> 15 years after which fitness renewal is compulsory.
                </p>
              </div>
            </div>
          </div>

          {/* Special Purpose Vehicles Card */}
          <div className="card max-[425px]:!w-full max-md:w-[48%] border-t-3 border-purple-600 sm:max-w-xs md:max-w-none bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
            <div className="card-body p-3 lg:p-6">
              <div className="flex justify-center mb-2 sm:mb-4">
                <div className="bg-purple-100 p-4 rounded-2xl group-hover:bg-purple-200 transition-colors duration-300">
                  <FaAmbulance className="text-purple-600 text-2xl md:text-3xl lg:text-4xl" />
                </div>
              </div>
              <h3 className="card-title justify-center text-base sm:text-lg lg:text-xl font-bold text-purple-700 mb-0">
                Special Purpose Vehicles
              </h3>
              <p className="text-gray-600 text-sm lg:text-base">
                Ambulance, Tourist Bus, Company Transport, etc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default VehiclesRequireFitness;