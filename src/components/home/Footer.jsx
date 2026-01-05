import {
  ArrowDownLeft,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <>
      <footer className="w-full px-5 py-6 md:px-16 mt-10 md:py-10 bg-zinc-950 mx-auto flex flex-col gap-10">
        {/* TOP ROW */}
        <div className="w-full flex flex-col md:flex-row justify-start items-start gap-6 md:justify-evenly">
          {/* Column 1 */}
          <div className="w-72 flex flex-col gap-2">
            <div className="text-neutral-50 text-xl font-medium font-[Poppins] leading-8 cursor-pointer">
              Bike Rental
            </div>

            <p className="text-zinc-200 text-sm font-medium font-[Poppins] ">
              Experience the freedom of two wheels with our premium bike rental
              service.
            </p>

            {/* Social icons */}
            <div className="flex gap-7 mt-2">
              <Twitter
                color="#ffffff"
                className="transition-all hover:scale-110 hover:opacity-80 cursor-pointer"
              />
              <Instagram
                color="#ffffff"
                className="transition-all hover:scale-110 hover:opacity-80 cursor-pointer"
              />
              <Youtube
                color="#ffffff"
                className="transition-all hover:scale-110 hover:opacity-80 cursor-pointer"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white text-base font-medium font-[Poppins] cursor-pointer">
              Quick Links
            </h3>

            {["Home", "Browse Bikes", "Reviews", "FAQs", "Contact"].map(
              (item) => (
                <p
                  onClick={() => {
                    if (item === "Home") {
                      navigate(`/`);
                    } else if (item === "Browse Bikes") {
                      navigate(`/search`);
                    } else if (item === "Reviews") {
                      navigate(`/review`);
                    } else if (item === "FAQs") {
                      navigate(`/faqs`);
                    } else {
                      navigate(`/contect`);
                    }
                  }}
                  key={item}
                  className="text-gray-200 text-sm font-[Poppins] hover:text-white/80 transition-all cursor-pointer "
                >
                  {item}
                </p>
              )
            )}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white text-base font-medium font-[Poppins] cursor-pointer">
              Our Services
            </h3>

            {[
              "City Bike Rentals",
              "Mountain Bike Rentals",
              "Scooter Rentals",
              "Family Bike Rentals",
              "Long Term Rentals",
            ].map((item) => (
              <p
                onClick={() => navigate(`/search`)}
                key={item}
                className="text-gray-200 text-sm font-[Poppins] hover:text-white/80 transition-all cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white text-base font-medium font-[Poppins] cursor-pointer">
              Contact Us
            </h3>

            <div className="flex items-center gap-2 hover:text-white/80 transition-all cursor-pointer">
              <MapPin color="#ffffff" />
              <p className="text-gray-200 text-sm font-[Poppins]">
                United States
              </p>
            </div>

            <div className="flex items-center gap-2 hover:text-white/80 transition-all cursor-pointer">
              <Phone color="#ffffff" />
              <p className="text-gray-200 text-sm font-[Poppins]">
                +1 9876543210
              </p>
            </div>

            <div className="flex items-center gap-2 hover:text-white/80 transition-all cursor-pointer">
              <Mail color="#ffffff" />
              <p className="text-gray-200 text-sm font-[Poppins]">
                info@bikerent.com
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-start whitespace-nowrap">
          <p className="text-slate-100 text-base font-[Poppins] cursor-pointer">
            © 2025 BikeRent. All rights reserved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-9 mt-3 sm:mt-0">
            {/* Terms */}
            <div className="flex items-center gap-2 hover:text-white/80 transition-all cursor-pointer group">
              <p className="text-slate-100 text-base font-[Poppins]">
                Terms of Service
              </p>
              <ArrowDownLeft
                color="#ffffff"
                className="rotate-180 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
              />
            </div>

            {/* Privacy */}
            <div className="flex items-center gap-2 hover:text-white/80 transition-all cursor-pointer group">
              <p className="text-slate-100 text-base font-[Poppins]">
                Privacy Policy
              </p>
              <ArrowDownLeft
                color="#ffffff"
                className="rotate-180 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
