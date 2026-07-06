"use client";

import Image from "next/image";
import {
  FaDownload,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

export default function RightSidebar() {
  return (
    <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden sticky top-3">
      <div className="relative w-full h-[350px]">
        <Image
          src="/assets/images/ic_background/bg-download-app.png"
          alt="Download App Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white px-4 py-6 space-y-5">
          <h2 className="text-xl font-bold tracking-wide">
            Download Application
          </h2>
          <a
            href="https://play.google.com/store/apps/details?id=com.your.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-white hover:text-primary animate-bounce cursor-pointer"
            aria-label="Download from Play Store"
          >
            <FaDownload />
          </a>
          <div className="bg-white rounded-full p-2 shadow-md">
            <Image
              src="/assets/logo.svg"
              alt="GadiyaHub Logo"
              width={180}
              height={40}
            />
          </div>
          <div className="flex items-center mt-6 justify-center gap-4 pt-2 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 p-2 rounded-full shadow hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition cursor-pointer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-pink-600 p-2 rounded-full shadow hover:bg-pink-600 hover:text-white hover:-translate-y-1 transition cursor-pointer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-green-600 p-2 rounded-full shadow hover:bg-green-600 hover:text-white hover:-translate-y-1 transition cursor-pointer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-red-600 p-2 rounded-full shadow hover:bg-red-600 hover:text-white hover:-translate-y-1 transition cursor-pointer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
