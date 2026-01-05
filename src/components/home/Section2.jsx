import { Bike, CircleCheckBig, ClipboardCheck, Package } from "lucide-react";
import React from "react";

const features = [
  {
    icon: <ClipboardCheck aria-hidden="true" />,
    title: "Wide Selection",
    text: "From city bikes to geared rides—pick what suits your journey.",
  },
  {
    icon: <Bike aria-hidden="true" />,
    title: "Flexible Rentals",
    text: "Rent by the hour, day, week, or even month. Your choice.",
  },
  {
    icon: <Package aria-hidden="true" />,
    title: "Doorstep Delivery",
    text: "Skip the pickup. We deliver and collect from your address.",
  },
  {
    icon: <CircleCheckBig aria-hidden="true" />,
    title: "Fully Inspected & Safe",
    text: "All bikes are serviced and sanitized before every ride.",
  },
];

const Section2 = () => {
  return (
    <section className="Section2 px-4 sm:px-10 pt-10 md:pt-20 bg-gray-50 max-w-[1500px] mx-auto">

      {/* Heading */}
      <div className="Heading">
        <h2
          className="
            text-zinc-950 text-3xl sm:text-4xl md:text-5xl
            font-medium md:font-semibold
            font-[Urbanist] text-center capitalize
            md:leading-[60px]
          "
        >
          Why Thousands Trust Us for Their Bike Rentals
        </h2>

        {/* Feature Grid */}
        <div className="Small_Sections flex flex-wrap gap-[4%] lg:gap-[1%] lg:justify-evenly items-start pt-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="
                my-4 bg-white p-4
                w-[48%] lg:w-72 h-60
                outline outline-1 outline-zinc-100
                rounded-2xl flex flex-col gap-4 lg:gap-6
              "
            >
              <div className="Icon w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                {item.icon}
              </div>

              <div className="text flex flex-col items-start gap-3 lg:gap-4">
                <h3 className="text-zinc-950 text-xl lg:text-2xl font-medium lg:font-semibold font-[Urbanist]">
                  {item.title}
                </h3>

                <p className="text-zinc-500 text-sm lg:text-base lg:leading-6 font-medium lg:font-normal font-[Poppins]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default Section2;
