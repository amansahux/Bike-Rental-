import React from "react";
import pic from "../../assets/Rectangle 3.png";
import pic2 from "../../assets/Rectangle 32.png";
import { Link } from "react-router-dom";

const StepCard = ({ number, title, desc }) => {
  return (
    <div className="Step flex items-start gap-5 lg:gap-8 xl:gap-5 w-full">
      {/* Number Circle */}
      <div className="w-[10%] sm:w-auto">
        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-neutral-50 rounded-full flex justify-center items-center">
          <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-none">
            {number}
          </h2>
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-3">
        <h3 className="text-neutral-50 text-2xl lg:text-3xl font-semibold lg:font-medium font-[Urbanist] leading-none">
          {title}
        </h3>
        <p className="text-zinc-200 text-base font-normal font-[Poppins] leading-6">
          {desc}
        </p>
      </div>
    </div>
  );
};

const steps = [
  { number: 1, title: "Find Your Bike", desc: "Browse or search by location, type, or budget." },
  { number: 2, title: "Customize Rental", desc: "Select rental period and choose delivery/pickup options." },
  { number: 3, title: "Checkout & Ride", desc: "Confirm payment, receive updates, and start riding." },
];

const StepsSection = () => {
  return (
    <section
      className="
        StepSection w-full pt-10 md:pt-20 px-4 sm:px-6 lg:px-18 bg-gray-50 font-[Poppins]
        2xl:max-w-[1500px] 2xl:mx-auto flex flex-col lg:flex-row lg:justify-evenly
      "
    >
      {/* IMAGE SECTION */}
      <div className="image w-full lg:w-1/2 flex-none">
        {/* MOBILE IMAGE */}
        <img
          loading="lazy"
          src={pic}
          alt="Steps preview"
          className="
            rounded-tl-2xl rounded-tr-2xl 
            object-cover w-full max-h-[720px] 
            lg:hidden
          "
        />

        {/* DESKTOP IMAGE */}
        <img
          loading="lazy"
          src={pic2}
          alt="Steps preview"
          className="
            rounded-tl-2xl rounded-bl-2xl 
            object-cover w-full h-full 
            hidden lg:block
          "
        />
      </div>

      {/* TEXT SECTION */}
      <div
        className="
          Text w-full lg:w-1/2 bg-black 
          py-6 px-6 md:px-5 lg:py-20 
          flex flex-col gap-10 lg:justify-evenly
          rounded-b-2xl lg:rounded-bl-none 
          lg:rounded-tr-2xl lg:rounded-br-2xl
        "
      >
        {/* Heading */}
        <h2 className="text-neutral-50 text-3xl lg:text-4xl font-medium lg:font-semibold font-[Urbanist]">
          Rent Your Bike in 3 easy steps
        </h2>

        {/* Steps List */}
        <div className="Steps flex flex-col gap-10">
          {steps.map((s, i) => (
            <StepCard key={i} number={s.number} title={s.title} desc={s.desc} />
          ))}
        </div>

        {/* Button */}
      <Link to='/search'>  <div className="Btn flex justify-center sm:justify-start w-full px-4 sm:px-10 pt-5 lg:pt-0">
          <button className="
            text-zinc-950 text-base font-normal font-[Poppins]
            bg-white hover:bg-white/90
            px-5 sm:px-10 py-4
            rounded-[100px] w-full sm:w-auto whitespace-nowrap
          ">
            Explore Bikes Now
          </button>
        </div></Link>
      </div>
    </section>
  );
};

export default StepsSection;
