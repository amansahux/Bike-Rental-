import {
  ChevronRight,
  Files,
  Check,
  Package,
  Bike,
  Wrench,
  CheckCircle,
  Phone,
  MessageCircle,
  CircleCheckBig,
  Download,
} from "lucide-react";
import User from "../assets/Ellipse 6041.svg";
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Map from "../assets/873eabd7b5ec70fd754e4042c9879487173c7a5b.png";

const TrackOrder = () => {
  const { state } = useLocation();
  // console.log(state);

  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  const steps = [
    {
      title: "Booking Confirmed",
      time: "Aug 12, 10:15 AM",
      active: true,
      icon: <CheckCircle className="w-7 h-7 text-green-600" />,
    },
    {
      title: "Bike Prepared",
      time: "Aug 12, 10:15 AM",
      active: false,
      icon: <Wrench className="w-7 h-7 text-zinc-500" />,
    },
    {
      title: "Out For Delivery",
      time: "Aug 12, 10:15 AM",
      active: false,
      icon: <Bike className="w-7 h-7 text-zinc-500" />,
    },
    {
      title: "Delivered",
      time: "Aug 12, 10:15 AM",
      active: false,
      icon: <Package className="w-7 h-7 text-zinc-500" />,
    },
  ];

  return (
    <main>
      <section className="px-5 sm:px-12 py-10 md:py-20 bg-gray-50 w-full max-w-[1500px] mx-auto">
        <div className="Content flex flex-col items-center xl:flex-row xl:items-start gap-10">
          <div className="LeftSide w-full xl:w-[65%]">
            {/* TOP AREA */}
            <div className="Top flex flex-col gap-6">
              {/* Breadcrumb */}
              <div className="Path flex items-center whitespace-nowrap text-zinc-600 text-xs font-medium font-[Poppins] lg:text-base">
                <span className="hidden sm:inline-block"> Home</span>
                <span className="hidden sm:inline-block">
                  <ChevronRight />
                </span>
                <span>Bikes</span>
                <ChevronRight />
                <span>{state.bikeTitle}</span>
                <ChevronRight />
                <span>Customize Rental</span>
                <ChevronRight />
                <span className="text-zinc-950">Checkout</span>
              </div>
              <div className="headTop flex flex-col gap-6 lg:flex-row lg:justify-between">
                <div className="Heading flex flex-col gap-6">
                  {/* Heading */}
                  <h2 className="text-zinc-950 text-3xl font-medium font-[Urbanist] md:text-4xl lg:text-zinc-950 lg:text-5xl lg:font-semibold capitalize lg:leading-[60px]">
                    Booking Confirmed!
                  </h2>

                  <p className="text-zinc-500 text-base font-[Poppins]">
                    Your ride is ready for delivery. Sit tight while we prepare
                    your bike.
                  </p>
                </div>

                {/* COPY BUTTON */}
                <div
                  onClick={() => handleCopy("#BR125689")}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                  className="BookingId  flex items-center gap-2 bg-white rounded-xl px-4 py-2 w-fit lg:h-fit  cursor-pointer border hover:border-zinc-400 transition-all"
                >
                  <h2 className="font-[Poppins]">Booking ID: #BR125689</h2>

                  {/* Icon Logic */}
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : hover ? (
                    <Files className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Files className="w-4 h-4 text-[#222]" />
                  )}
                </div>
              </div>
            </div>

            {/* MAP SECTION */}
            <div className="Main bg-white p-4 md:p-5 lg:p-6 rounded-2xl mt-8 w-full">
              <div className="Map flex flex-col gap-6">
                <img
                  src={Map}
                  alt="Map"
                  className="h-96 rounded-3xl object-cover"
                />
                <div className="content flex flex-col gap-2">
                  <h3 className="text-zinc-950 text-xl font-medium font-[Poppins]">
                    Arriving In 30 Minutes
                  </h3>
                  <p className="text-zinc-500 text-sm font-[Poppins]">
                    We'll notify you when the bike leaves our hub.
                  </p>
                </div>
              </div>
            </div>

            {/* DELIVERY STATUS */}
            <div className="Main2 pt-[60px] w-full">
              <div className="Heading flex flex-col gap-3">
                <h2 className="text-black text-xl font-medium font-[Poppins]">
                  Delivery Status
                </h2>
                <p className="text-zinc-500 text-sm font-[Poppins] pb-6">
                  Track your bike delivery in real-time.
                </p>
              </div>

              <div className="relative flex flex-col md:flex-row md:justify-between gap-6">
                {steps.map((item, index) => {
                  const isLast = index === steps.length - 1;

                  return (
                    <div
                      key={index}
                      className={`relative flex md:flex-col items-center gap-4 p-4 rounded-2xl w-full border bg-white
          ${item.active ? "border-green-600 shadow-sm" : "border-zinc-200"}
        `}
                    >
                      {/* CONNECTOR LINES */}
                      {!isLast && (
                        <>
                          {/* Mobile – vertical line */}
                          <span
                            className={`absolute top-full left-1/2 -translate-x-1/2 md:hidden 
        w-[2px] h-10 
        ${item.active ? "bg-green-500" : "bg-zinc-300"}
      `}
                          ></span>

                          {/* Desktop – horizontal line */}
                          <span
                            className={`hidden md:block absolute top-1/2 left-full 
        h-[2px] w-10 
        ${item.active ? "bg-green-500" : "bg-zinc-300"}
      `}
                          ></span>
                        </>
                      )}

                      {/* ICON */}
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center
            ${item.active ? "bg-green-100" : "bg-neutral-100"}
          `}
                      >
                        {item.icon}
                      </div>

                      {/* TEXT */}
                      <div className="flex flex-col">
                        <p className="text-zinc-950 text-base font-medium font-[Poppins]">
                          {item.title}
                        </p>
                        <p className="text-zinc-500 text-sm font-[Poppins]">
                          {item.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="Main3 pt-14 w-full">
              {" "}
              <div className="w-full p-4 bg-white rounded-2xl border border-zinc-200 flex flex-col gap-3">
                {/* Title */}
                <h2 className="text-black text-xl font-medium font-[Poppins]">
                  Delivery Partner
                </h2>

                <div className="flex flex-col gap-6 md:flex-row whitespace-nowrap md:justify-between">
                  {/* Partner Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={User}
                      alt="Delivery Partner"
                      className="w-14 h-14 rounded-full"
                    />

                    <div className="flex flex-col">
                      <h3 className="text-zinc-950 text-2xl font-semibold font-[Urbanist]">
                        Floyd Miles
                      </h3>
                      <p className="text-zinc-600 text-base font-[Poppins]">
                        Owner of Rental Bikes
                      </p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row lg:w-auto gap-4 pt-2">
                    {/* Call Now */}
                    <button className="w-full bg-zinc-950 text-white pl-6 pr-10 py-4 rounded-full flex items-center justify-center gap-3 cursor-pointer hover:bg-zinc-950/80 transition">
                      <Phone className="w-5 h-5" />
                      <span className="text-base font-[Poppins]">Call Now</span>
                    </button>

                    {/* WhatsApp Chat */}
                    <button className="group w-full border border-zinc-900 pl-6 pr-10 py-4 rounded-full flex items-center justify-center gap-3 transition-all ease-linear 0.3s bg-white hover:bg-zinc-950">
                      <MessageCircle className="w-5 h-5 text-zinc-900 transition group-hover:text-white" />
                      <span className="text-base font-[Poppins] text-zinc-900 transition group-hover:text-white">
                        WhatsApp Chat
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="Main4 pt-10 w-full ">
              <div className="Heading pb-6">
                <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8 md:text-2xl md:font-semibold">
                  Before Your Ride
                </h2>
              </div>
              <div className="Contents flex flex-col gap-4">
                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Keep a valid driving license ready.
                  </p>
                </div>

                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Wear a helmet (provided with rental).
                  </p>
                </div>

                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Inspect the bike upon delivery.
                  </p>
                </div>

                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Full Refund on Cancelations <br className="sm:hidden " />{" "}
                    Before 24 Hours
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* RightSide (Blank For Now) */}
          <div className="RightSide flex flex-col items-center ">
            <div className=" w-auto sm:w-96 md:w-110 p-6 bg-white rounded-3xl border border-zinc-200 flex flex-col gap-8">
              {/* Header */}
              <div className="border-b border-zinc-200 pb-4 flex flex-col gap-4">
                <h2 className="text-zinc-950 text-xl font-semibold font-[Poppins]">
                  Your Rental Summary
                </h2>

                <div className="flex gap-4">
                  <img
                    className="w-24 h-24 rounded-xl object-cover"
                    src={state.bikeImage}
                    alt="Bike"
                  />

                  <div className="flex flex-col lg:justify-center">
                    <h3 className="text-2xl font-semibold font-[Urbanist] text-zinc-950">
                      {state.bikeTitle}
                    </h3>
                    <p className="text-zinc-600 text-base font-[Poppins]">
                      {state.bikeTagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details Section */}
              <div className="flex flex-col gap-5">
                {/* Rental Duration */}
                <div className="flex items-center gap-6 pb-4 border-b border-zinc-200">
                  <span className="w-44 text-base font-[Poppins] text-zinc-950">
                    Rental Duration:
                  </span>
                  <span className="text-base font-[Poppins] text-zinc-700">
                    {`${state.days} days`}
                  </span>
                </div>

                {/* Delivery Address */}
                <div className="flex flex-col gap-4 pb-4 border-b border-zinc-200">
                  <span className="text-base font-[Poppins] text-zinc-950">
                    Delivery Address
                  </span>
                  <p className="text-base font-[Poppins] text-zinc-700 leading-6 whitespace-nowrap">
                    {state.fullAddress}
                  </p>
                </div>

                {/* Payment Title */}
                <h3 className="text-lg font-medium font-[Poppins] text-zinc-950">
                  Payment Details
                </h3>

                {/* Amount Paid */}
                <div className="flex items-center gap-6">
                  <span className="w-44 text-base font-[Poppins] text-zinc-950">
                    Amount Paid:
                  </span>
                  <span className="text-base font-[Poppins] text-zinc-950 font-medium">
                    {`$${state.totalPrice}:00`}
                  </span>
                </div>

                {/* Deposit */}
                <div className="flex items-center gap-6">
                  <span className="w-44 text-base font-[Poppins] text-zinc-700">
                    Security Deposit:
                  </span>
                  <span className="text-base font-[Poppins] text-zinc-950 font-medium">
                    {`$${state.totalPrice}:00`}
                  </span>
                </div>

                {/* Refund Info */}
                <div className="flex items-center gap-6">
                  <span className="w-44 text-base font-[Poppins] text-zinc-700 leading-6">
                    If Ride Cancelation Within 24 Hours
                  </span>
                  <span className="text-base font-[Poppins] text-green-600">
                    Refundable
                  </span>
                </div>

                {/* Invoice */}
                <button className="flex items-center gap-3 p-3 bg-green-100 rounded-2xl group cursor-pointer">
                  <Download className="text-green-600" />

                  <span className="text-green-600 text-base underline font-[Poppins]">
                    View Invoice PDF
                  </span>
                </button>
              </div>
            </div>
            <div className="Main3 pt-14 w-full">
              <div className="w-full p-4 bg-white rounded-2xl border border-zinc-200 flex flex-col gap-3">
                {/* Title */}
                <div className="flex flex-col gap-6">
                  <div className="w-96 p-6  flex flex-col items-center gap-8">
                    {/* Title Section */}
                    <div className="flex flex-col items-center gap-3 text-center">
                      <h2 className="text-zinc-950 text-xl font-medium font-[Poppins]">
                        Need Help With Your Booking?
                      </h2>
                      <p className="text-zinc-600 text-base font-[Poppins] leading-6">
                        Our support team is available 24/7 to assist you with
                        any issues or questions.
                      </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-4 whitespace-nowrap">
                      {/* Call Now Button */}
                      <button className="flex items-center gap-3 px-6 py-4 bg-zinc-950 rounded-full text-white font-[Poppins] cursor-pointer hover:bg-zinc-950/83">
                        <Phone className="w-6 h-6" />
                        Call Now
                      </button>

                      {/* Chat Now Button */}
                       <button className="group w-full border border-zinc-900 pl-6 pr-10 py-4 rounded-full flex items-center justify-center gap-3 transition-all ease-linear 0.3s bg-white hover:bg-zinc-950">
                      <MessageCircle className="w-5 h-5 text-zinc-900 transition group-hover:text-white" />
                      <span className="text-base font-[Poppins] text-zinc-900 transition group-hover:text-white">
                      Chat
                      </span>
                    </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TrackOrder;
