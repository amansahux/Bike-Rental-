import { CircleCheckBig } from "lucide-react";
import React from "react";

import Svg from "../../assets/Shield-Broken.svg";
import BikeImg from "../../assets/BikeImg.png";

const CareSection = () => {
  return (
    <section className="CareSection px-5 sm:px-12 pt-10 md:pt-20 lg:pt-30 w-full bg-gray-50 max-w-[1500px] mx-auto">

      <div className="Content flex flex-col justify-center items-center lg:flex-row lg:justify-between xl:justify-center gap-5 xl:gap-30 mt-10">

        {/* LEFT */}
        <div className="Left flex flex-col gap-6">

          {/* Heading */}
          <h2 className="
            text-zinc-950 text-3xl lg:text-5xl
            font-medium lg:font-semibold
            font-[Urbanist] capitalize lg:leading-[60px]
          ">
            We Care About
            <br className="md:hidden" />
            Your Safety
          </h2>

          {/* Points List */}
          {[
            "Sanitized bikes before each delivery",
            "Helmet included (on request)",
            "Free repairs for long-term rentals",
            "24/7 support team",
          ].map((item, index) => (
            <div
              key={index}
              className="sunheading flex items-center gap-4"
            >
              <CircleCheckBig aria-hidden="true" />
              <h3 className="text-zinc-700 text-base font-medium font-[Poppins] leading-6">
                {item}
              </h3>
            </div>
          ))}

          {/* Guarantee Card */}
          <div className="p-4 flex gap-4 bg-white items-center w-fit rounded-2xl">
            <div className="bg-black w-12 h-12 rounded-full flex justify-center items-center shrink-0">
              <img
                loading="lazy"
                src={Svg}
                alt="Shield"
                className="w-6 h-6 object-contain"
              />
            </div>

            <div>
              <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
                Quality Guarantee
              </h2>
              <p className="text-zinc-600 text-sm font-medium font-[Poppins]">
                If you're not satisfied with your bike, we'll replace it free of
                charge.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="Right rounded-3xl overflow-hidden h-96 md:w-[640px] lg:h-auto w-full">
          <img
            loading="lazy"
            src={BikeImg}
            alt="Bike"
            className="object-cover object-center h-full w-full"
          />
        </div>

      </div>
    </section>
  );
};

export default CareSection;
