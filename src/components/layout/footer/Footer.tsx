import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaIdCard,
} from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { MdEmail, MdPhone, MdBusiness } from "react-icons/md";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import Image from "next/image";
import { FaLocationDot } from "react-icons/fa6";

const Footer = ({ data }: any) => {
  const sectionsMap = createSectionMap(data?.data?.sections);
  const bgImage = sectionsMap["Footer Image"] || [];

  return (
    <>
      <footer
        className="bg-primary text-white bg-cover"
        style={{
          backgroundImage: bgImage[0]?.url ? `url(${bgImage[0].url})` : "",
        }}
      >
        <div className="bg-primary/90 ">
          <div className="pt-3 sm:pt-6  px-2 sm:px-3 container max-xl:max-w-[1280px] mx-auto">
            {/* TOP GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 sm:gap-6 gap-3">
              {/* Left Logo / Description */}
              <div className="lg:col-span-3">
                <Link
                  href="/"
                  aria-label="Gadiyadekho Home"
                  className="inline-block"
                >
                  <Image
                    src="/assets/white-logo.svg"
                    alt="Gadiyadekho"
                    width={160}
                    height={40}
                    priority
                    sizes="(max-width: 640px) 120px, 160px"
                    className="w-auto sm:!h-[55px] !h-[40px]"
                  />
                </Link>
                {/* Navigation */}
                <p className="text-[16px] font-extrabold capitalize tracking-tight">
                  India's multi category vehicle platform
                </p>
                <p className="text-sm text-blue-100 mt-1">
                  GadiyaHub helps you explore, buy, and sell new, used, and
                  electric vehicles easily. Stay updated with finance,
                  insurance, and trusted dealer support — all in one place.
                </p>
              </div>

              <nav
                className="sm:mt-4 mt-2 text-blue-100 
  grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 
  sm:gap-5 gap-2 lg:col-span-9"
                aria-label="Footer Navigation"
              >
                {/* VEHICLES */}
                <div>
                  <h3 className="font-bold text-base mb-3 border-b border-gray-400 pb-1.5 text-white">
                    VEHICLES
                  </h3>
                  <ul className="space-y-2">
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.NEW_VEHICLES_FILTER + "?category=Cars"}
                        className="hover:text-white text-blue-100 text-sm transition"
                      >
                        New Vehicles
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={
                          APP_ROUTES.ELECTRIC_VEHICLES_FILTER +
                          "?category=Electric Cars"
                        }
                        className="hover:text-white text-blue-100 text-sm transition"
                      >
                        Electric Vehicles
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href="/compare"
                        className="hover:text-white text-blue-100 text-sm transition"
                      >
                        Comapre Vehicles
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* SERVICES */}
                <div>
                  <h3 className="font-bold text-base mb-3 border-b border-gray-400 pb-1.5 text-white">
                    SERVICES
                  </h3>
                  <ul className="space-y-2">
                    <li className="max-sm:mb-1">
                      <Link
                        href="/about-us"
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        About Us
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.FAQ}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        FAQ
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.HELP_CENTER}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Help Center
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* RESOURCES */}
                <div>
                  <h3 className="font-bold text-base mb-3 border-b border-gray-400 pb-1.5 text-white">
                    RESOURCES
                  </h3>
                  <ul className="space-y-2">
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.VEHICLE_INSURANCE}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Vehicle Insurance
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.VEHICLE_LOAN}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Vehicle Loan Guide
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.NEWVEHICLEGUIDE}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Be Expert Buyer
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* LEGAL */}
                <div>
                  <h3 className="font-bold text-base mb-3 border-b border-gray-400 pb-1.5 text-white">
                    LEGAL
                  </h3>
                  <ul className="space-y-2">
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.TERMS_CONDITIONS}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Terms of Service
                      </Link>
                    </li>
                    <li className="max-sm:mb-1">
                      <Link
                        href={APP_ROUTES.PRIVACY_POLICY}
                        className="hover:text-white text-blue-100 text-sm"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* COMPANY INFO */}
                <div className="col-span-2 md:col-span-4 lg:col-span-2 xl:col-span-2">
                  <h3 className="font-bold text-base mb-3 border-b border-gray-400 pb-1.5 text-white">
                    COMPANY INFO
                  </h3>
                  <ul className="space-y-3 text-blue-100">
                    <li className="flex items-start gap-2">
                      <MdBusiness className="text-blue-300 w-5 h-5 mt-0.5" />
                      <p className="text-sm">
                        A to Z Vehicle Solution Pvt. Ltd.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <FaIdCard className="text-blue-300 w-5 h-5 mt-0.5" />
                      <p className="text-sm">
                        <span className="font-semibold text-blue-200">
                          CIN:
                        </span>{" "}
                        U45102HR2025PTC132287
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <FaLocationDot className="text-blue-300 w-5 h-5 mt-0.5" />
                      <p className="text-sm leading-relaxed">
                        Plot No. 708 , 2nd Floor, Gandhi Nagar, Road in front of
                        Rest House, Hansi, Hisar, Haryana, 125033
                      </p>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
            <div className="sm:mt-6 mt-4 sm:pt-4 py-3 border-t border-gray-400">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 gap-2">
                {[
                  {
                    icon: <MdEmail className="w-5 h-5 text-white" />,
                    title: "Email Support",
                    text: "support@gadiyahub.com",
                    link: "mailto:support@gadiyahub.com",
                  },
                  {
                    icon: <MdPhone className="w-5 h-5 text-white" />,
                    title: "WhatsApp (24×7)",
                    text: "+91 9729075897",
                    link: "https://wa.me/919729075897",
                  },
                  {
                    icon: <MdEmail className="w-5 h-5 text-white" />,
                    title: "General Info",
                    text: "Info@GadiyaHub.com",
                    link: "mailto:Info@GadiyaHub.com",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center sm:gap-3 gap-1">
                    <div className="bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors duration-200">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 font-medium">
                        {item.title}
                      </p>
                      <Link
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white hover:text-blue-100 transition"
                      >
                        {item.text}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-500 bg-blue-950/60">
          <div className="container mx-auto px-3 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-blue-100 font-semibold text-center md:text-left">
              © {new Date().getFullYear()} A to Z Vehicle Solution Pvt. Ltd. All
              rights reserved.
            </p>
            <div className="flex gap-3">
              {[
                {
                  Icon: FaFacebookF,
                  link: "https://www.facebook.com/share/193uUmVFwc/",
                  color: "hover:bg-blue-600",
                },
                {
                  Icon: FaLinkedinIn,
                  link: "https://www.linkedin.com/in/gadiyahub",
                  color: "hover:bg-blue-700",
                },
                {
                  Icon: RiTwitterXFill,
                  link: "https://x.com/GadiyaHub",
                  color: "hover:bg-black",
                },
                {
                  Icon: FaInstagram,
                  link: "https://www.instagram.com/gadiyahub",
                  color:
                    "hover:bg-gradient-to-tr hover:from-purple-600 hover:via-pink-600 hover:to-orange-500",
                },
                {
                  Icon: FaYoutube,
                  link: "https://youtube.com/@gadiyahub",
                  color: "hover:bg-red-600",
                },
                {
                  Icon: FaTelegramPlane,
                  link: "https://t.me/GadiyaHub",
                  color: "hover:bg-blue-500",
                },
              ].map((item, i) => (
                <Link
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative bg-white text-blue-900 hover:text-white ${item.color}  hover:scale-110 transition-all duration-300 rounded-full p-2.5 hover:shadow-xl hover:shadow-blue-500/50`}
                >
                  <item.Icon className="h-4 w-4 relative z-10" />
                  {/* Ripple effect */}
                  <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping"></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
