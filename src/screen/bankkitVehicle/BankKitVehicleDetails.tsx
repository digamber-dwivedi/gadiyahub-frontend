"use client";
import React from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { RippleButton } from "@/components/ui/button";
import { FaAngleDoubleRight, FaEye } from "react-icons/fa";
import { RiEdit2Fill } from "react-icons/ri";
import { FaCircleChevronRight } from "react-icons/fa6";
import {
  FaCarSide,
  FaIdCard,
  FaGasPump,
  FaUsers,
  FaWeightHanging,
  FaHashtag,
  FaClipboardCheck,
  FaCalendarAlt,
} from "react-icons/fa";
import { MdModelTraining, MdVerifiedUser } from "react-icons/md";
import { TbWeight } from "react-icons/tb";
import SelectedVehicle from "../used_vehicle_details/SelectedVehicle";
import SimilarVehicle from "../used_vehicle_details/SimilarVehicle";
import RecommendedVehicles from "../used_vehicle_details/RecommendedVehicles";
// import VehiclePrices from "../used_vehicle_details/VehiclePrices";

const vehicleDetails = [
  { label: "Vehicle No.", value: "HR26189803", icon: <FaIdCard /> },
  { label: "Model Name", value: "Hyundai Creta", icon: <MdModelTraining /> },
  { label: "Registry Authority", value: "BHIWANI HR", icon: <FaCarSide /> },
  { label: "Fuel Type", value: "Petrol", icon: <FaGasPump /> },
  { label: "Seating Capacity", value: "5 Seater", icon: <FaUsers /> },
  { label: "CC", value: "1497 cc", icon: <TbWeight /> },
  { label: "Gross Weight", value: "1454 kg", icon: <FaWeightHanging /> },
  {
    label: "Chassis Number",
    value: "MBHL182CXMMM23456YES",
    icon: <FaHashtag />,
  },
  { label: "HP", value: "YES", icon: <MdVerifiedUser /> },
  {
    label: "Insurance Valid Upto",
    value: "27 Years 2024",
    icon: <FaClipboardCheck />,
  },
  {
    label: "Fitness Valid Upto",
    value: "17 November 2026",
    icon: <FaCalendarAlt />,
  },
];

const BankKitVehicleDetails = () => {
  const images = ["/used-car.png", "/used-car.png"];
  return (
    <div className="mb-8">
      {/* Top Section */}
      <SectionWrapper className="md:!p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 sm:gap-4 lg:gap-8">
          {/* LEFT: Image Slider */}
          <div className="relative w-full max-w-full">
            <div className="w-full min-w-0 sm:order-2 md:order-1 lg:order-2">
              <CustomSwiper
                breakpoints={{ 300: { slidesPerView: 1, spaceBetween: 10 } }}
                data={images}
                renderSlide={(item) => (
                  <img
                    src={item}
                    alt="Car Image"
                    className="w-full 2xl:h-[450px] lg:h-[370px] md:h-[320px] sm:h-[380px] min-[450px]:h-[320px] h-[230px] object-cover rounded-lg"
                  />
                )}
              />
            </div>
          </div>

          {/* RIGHT: Info */}
          <div className="flex flex-col justify-between h-full md:mt-4">
            <div>
              <h2 className="sm:text-2xl text-lg font-bold truncate">
                Hyundai Creta 2024
              </h2>
              <p className="sm:text-xl text-md text-primary sm:mt-3 font-semibold mb-2">
                ₹12.45 Lakh
              </p>
              <div className="flex justify-between border-b border-gray-300 text-gray-600 font-medium sm:font-semibold py-1">
                <p className="text-primary sm:text-sm text-xs">
                  Manufacturing Year
                </p>
                <p className="sm:text-sm text-xs">2024</p>
              </div>
              <div className="flex justify-between border-b mt-3 border-gray-300 text-gray-600 font-medium sm:font-semibold py-1">
                <p className="text-primary sm:text-sm text-xs">
                  Kilometer driven
                </p>
                <p className="sm:text-sm text-xs">200000</p>
              </div>
              <div className="flex justify-between border-b mt-3 border-gray-300 text-gray-600 font-medium sm:font-semibold py-1">
                <p className="text-primary sm:text-sm text-xs">Fuel Type</p>
                <p className="sm:text-sm text-xs">Petrol</p>
              </div>
              <div className="flex justify-between border-b mt-3 border-gray-300 text-gray-600 font-medium sm:font-semibold py-1">
                <p className="text-primary sm:text-sm text-xs">Ownership</p>
                <p className="sm:text-sm text-xs">1st</p>
              </div>
              <div className="flex justify-between mt-3 text-gray-600 font-medium py-1">
                <p className="sm:text-sm text-xs">
                  Location in{" "}
                  <span className="text-primary font-medium sm:font-semibold inline-flex items-center gap-1 cursor-pointer">
                    New Delhi <RiEdit2Fill />
                  </span>
                </p>
              </div>
              <span className="flex gap-2 font-semibold text-primary items-center my-2 sm:my-3">
                <FaEye /> 202
              </span>
              <p className="sm:text-sm text-xs text-gray-500">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod
                repellendus, ipsam voluptates nesciunt tempore accusantium in
                sunt temporibus cumque ullam, cupiditate, laboriosam earum. At
                dolorem error, odit explicabo vitae sed!
              </p>
              <div className="flex gap-3 sm:mt-4 mt-2 justify-center">
                <RippleButton className="flex text-nowrap w-[47%] sm:w-[49%]">
                  Contact Seller <FaAngleDoubleRight />
                </RippleButton>
                <RippleButton className="flex text-nowrap w-[47%] sm:w-[49%]">
                  Change Vehicle <FaAngleDoubleRight />
                </RippleButton>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
      {/* Used Vehicle Grid */}
      <div className="grid lg:grid-cols-[70%_28%] gap-4 md:my-8 my-4">
        <SectionWrapper className="border sm:!p-5 border-gray-200  bg-white rounded-xl shadow-sm">
          <div>
            <h3 className="text-[20px] font-extrabold text-primary relative inline-block">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Hyundai Creta <span className="text-black">Overview</span>
              </span>
              <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
            </h3>

            <div className="grid sm:grid-cols-2 grid-cols-1 gap-2 mt-4 h-[250px] overflow-auto">
              {vehicleDetails?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3  border-b border-gray-200 p-3 hover:bg-gray-50 transition-shadow"
                >
                  <div className="text-gray-400 text-xs">{item.icon}</div>
                  <div className="flex justify-between items-center w-full">
                    <p className="text-xs font-medium text-gray-600">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-primary">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>
        {/* Brand Grid Box */}
        <div className="bg-white shadow rounded-xl w-full lg:block hidden sm:p-4 p-2 border border-gray-200">
          <h3 className="text-lg font-semibold mb-3 text-primary">
            Used Vehicle By Location
          </h3>
          <div className="grid grid-cols-3 gap-0">
            {/* Example Brand Box */}
            {[
              { name: "New Delhi", img: "/no-image.jpg" },
              { name: "Hisar", img: "/no-image.jpg" },
              { name: "Mumbai", img: "/no-image.jpg" },
              { name: "Gurugram", img: "/no-image.jpg" },
              { name: "Kolkata", img: "/no-image.jpg" },
              { name: "Bhiwani", img: "/no-image.jpg" },
            ].map((brand, index) => (
              <div
                key={index}
                className="flex flex-col items-center sm:p-2 py-2 sm:py-4 border rounded-0 border-gray-300 hover:shadow cursor-pointer transition-all"
              >
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="sm:w-15 w-12 h-12 sm:h-15 object-contain mb-1"
                />
                <span className="text-xs text-center text-gray-700">
                  {brand.name}
                </span>
              </div>
            ))}
            <a
              href="#"
              className="font-semibold text-sm text-primary inline-flex items-center gap-2 mt-3"
            >
              View All <FaCircleChevronRight />
            </a>
          </div>
        </div>
      </div>
      <SelectedVehicle />
      {/* <SimilarVehicle /> */}
      <RecommendedVehicles />
      {/* <VehiclePrices /> */}
    </div>
  );
};

export default BankKitVehicleDetails;
