import React from "react";
import {
  FaCar,
  FaMotorcycle,
  FaTruck,
  FaBus,
  FaTractor,
  FaBolt,
  FaShieldAlt,
  FaCheckCircle,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

import { MdLocationOn } from "react-icons/md";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { Metadata } from "next";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
export const metadata: Metadata = createStaticMetadata(staticPagesSeo.about);
export default function AboutUs() {
  const services = [
    {
      icon: <FaMotorcycle className="w-6 h-6" />,
      title: "Two Wheeler & Three Wheeler",
      desc: "Explore prices, mileage, features, and dealer information for scooters, bikes, and auto rickshaws.",
    },
    {
      icon: <FaCar className="w-6 h-6" />,
      title: "Cars",
      desc: "Compare new and used car models with prices, features, and 360° view.",
    },
    {
      icon: <FaTruck className="w-6 h-6" />,
      title: "Commercial Vehicle & Truck",
      desc: "Find details of small to heavy commercial vehicles and trucks.",
    },
    {
      icon: <FaBus className="w-6 h-6" />,
      title: "School Bus & Passenger Vehicles",
      desc: "Get information about safety, capacity, and engine performance.",
    },
    {
      icon: <FaTractor className="w-6 h-6" />,
      title: "Tractor & Construction Equipment",
      desc: "Check specifications and details for farming and construction machinery.",
    },
    {
      icon: <FaBolt className="w-6 h-6" />,
      title: "Hybrid & Electric Vehicles",
      desc: "Learn about EV charging, range, battery life, and upcoming models.",
    },
  ];

  const features = [
    "India’s first multi-category vehicle platform",
    "Detailed information for every type of vehicle",
    "Price, features, dealer details, and 360° view — all in one place",
    "Simple, modern, and mobile-friendly design",
    "Fast and accurate updates",
    "Trusted data and transparent information",
  ];

  // Replace these with your real support values
  const supportEmail = "support@gadiyahub.com";
  const websiteUrl = "https://www.gadiyahub.com";
  const whatsappNumber = "+919876543210"; // international format, no spaces (example)
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`;

  return (
    <div className="min-h-screen bg-white text-gray-900 text-[0.9rem] leading-relaxed">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white py-6 px-3">
        <div className="max-w-4xl mx-auto text-center space-y-2">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-1">
            <span className="text-xs font-semibold">🚗 ABOUT US</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Welcome to <span className="text-orange-400">GadiyaHub</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            India’s first multi-category vehicle platform, where you can find
            complete information about every type of vehicle — whether it’s a
            Two Wheeler, Three Wheeler, Four Wheeler, Commercial Vehicle, Truck,
            School Bus, Tractor, Construction Equipment, Hybrid, or Electric
            Vehicle.
          </p>
          <p className="text-sm text-white/80 max-w-xl mx-auto">
            On GadiyaHub, you can easily explore any vehicle’s price,
            specifications, features, dealer details, 360° view, and full
            description — all in one place.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-8 px-3">
        <div className="max-w-4xl mx-auto">
          <div className="bg-primary/10 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <FaShieldAlt className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Our Mission
              </h2>
            </div>
            <p className="text-gray-700 text-[0.9rem]">
              Our goal is to provide complete and accurate information for every
              vehicle category to every person in India on a single platform.
              Through advanced technology and data, we aim to make the process
              of buying, comparing, and researching vehicles smarter, simpler,
              and more reliable.
            </p>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-8 px-3 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-gray-900">
            Our Key Services
          </h2>
          <p className="text-center text-gray-600 mb-6 text-base">
            Comprehensive vehicle information across all categories
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-primary group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-2 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-base font-semibold mb-1 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-[0.85rem]">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="py-8 px-3">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-gray-900">
            Why Choose <span className="text-primary">GadiyaHub?</span>
          </h2>
          <p className="text-center text-gray-600 mb-6 text-base">
            The most trusted vehicle platform in India
          </p>
          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-2 bg-white p-3 rounded-lg border border-primary/10 hover:border-primary transition-all"
              >
                <FaCheckCircle className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-gray-700 text-[0.9rem]">{feature}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-4 max-w-2xl mx-auto">
              <p className="text-[0.9rem] text-gray-800 italic">
                "We believe your vehicle is not just a machine — it’s your
                journey companion. And at GadiyaHub, our purpose is to make that
                journey smart, safe, and effortless."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div className="py-8 px-3 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">🎯</span>
          </div>
          <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
          <p className="text-[0.9rem] text-white/90 leading-relaxed">
            The vision of GadiyaHub is to become India’s most trusted and
            preferred automobile platform, where every user finds the right
            vehicle, accurate information, and the best experience — all in one
            place.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-7 px-3 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-gray-900">
            Contact Us
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Have a question or suggestion? We’re always here to help.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            {/* Email */}
            <a
              href={`mailto:${supportEmail}`}
              className="flex items-center justify-center gap-2 bg-primary text-white p-3 rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow-md text-sm"
              title="Email Support"
            >
              <FaEnvelope className="w-4 h-4" />
              <span>{supportEmail}</span>
            </a>

            {/* WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition-all shadow-sm hover:shadow-md text-sm"
              title="WhatsApp Support"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Address Section */}
          <div className="mt-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5 max-w-md mx-auto shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 flex items-center gap-2 justify-center">
                <MdLocationOn className="w-5 h-5 text-primary" />
                <span>Our Office Address</span>
              </h3>
              <p className="text-gray-700 text-[0.85rem] leading-relaxed text-center">
                Plot No. 708 , 2nd Floor, Gandhi Nagar Road, <br />
                In front of Rest House, Hansi, Hisar, Haryana
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-6 px-3">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg md:text-xl font-bold mb-1">
            <span className="text-primary">GadiyaHub</span> – India’s First
            Multi-Category Vehicle Platform
          </h3>
          <p className="text-gray-400 text-[0.85rem]">
            Where every vehicle’s information is available — all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
