import React, { useState } from "react";
import bulb from "../assets/ion_bulb.svg";
import { useNavigate } from "react-router-dom";

const RentalSummary = ({
  bike,
  startDate,
  endDate,
  selectedDelivery,
  selectedAddOns,
}) => {
  const navigate = useNavigate();

  // 1) Convert date strings to Date objects
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  // 2) Calculate difference in days
  let days = 0;
  if (start && end) {
    const diffTime = end.getTime() - start.getTime();
    days = Math.ceil(diffTime / (1000 * 60 * 60 * 24) + 1);
  }

  // 3) Calculate Bike rental price
  const bikeRentalPrice = days > 0 ? bike.price * days : 0;

  // 4) Add-on price (each add-on = 20)
  const addOnPrice = selectedAddOns.length * 20;

  // 5) Delivery price
  const deliveryPrice = selectedDelivery === "home" ? 20 : 0;

  // 6) Total price
  const totalPrice = bikeRentalPrice + addOnPrice + deliveryPrice;

  // 7) Button Disable Logic
  const isButtonDisabled = !startDate || !endDate || !selectedDelivery;

  // 8) Formate Date
  const formatReadableDate = (dateString) => {
    if (!dateString) return "";

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const d = new Date(dateString);
    const month = months[d.getMonth()];
    const day = d.getDate();

    return `${month} ${day}`;
  };

  return (
    <div className="w-96 p-6 bg-white rounded-3xl border border-zinc-200 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        {/* Bike info */}
        <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
          Your Rental Summary
        </h2>

        <div className="flex items-center gap-8 ">
          <img
            src={bike.img}
            className="min-w-[100px] min-h-[100px] max-w-[100px] max-h-[100px] rounded-lg object-cover"
          />
          <div className="flex flex-col gap-2">
            <h3 className="text-zinc-950 text-2xl font-semibold font-[Urbanist]">
              {bike.title}
            </h3>
            <p className="text-zinc-600 text-base font-normal font-[Poppins]">
              {bike.tagline}
            </p>
          </div>
        </div>

        {/* Rental Details */}
        <div className="flex flex-col gap-4">
          {/* Rental Dates */}
          <DetailRow
            label="Rental Dates:"
            value={
              startDate && endDate
                ? `${formatReadableDate(startDate)} → ${formatReadableDate(
                    endDate
                  )} (${days} days)`
                : "Not selected"
            }
          />

          {/* Delivery */}
          <DetailRow
            label="Delivery Option:"
            value={selectedDelivery === "home" ? "Home Delivery" : "Pick Up"}
          />

          {/* Add-ons */}
          <DetailRow
            label="Add-ons:"
            value={
              selectedAddOns.length > 0 ? selectedAddOns.join(", ") : "None"
            }
          />

          {/* Pricing */}
          <PriceRow
            label={`Bike Rental (${days} days)`}
            value={`$${bikeRentalPrice}.00`}
          />

          {selectedAddOns.map((item) => (
            <PriceRow key={item} label={item} value="$20.00" />
          ))}

          {selectedDelivery === "home" && (
            <PriceRow label="Home Delivery" value="$20.00" />
          )}

          {/* Total */}
          <div className="flex items-center gap-6 pt-2">
            <span className="w-44 text-zinc-950 text-xl font-medium">
              Total
            </span>
            <span className="text-zinc-950 text-xl font-medium">
              ${totalPrice}.00
            </span>
          </div>

          {/* Info Box */}
          <div className="p-3 bg-yellow-50 rounded-2xl flex items-center gap-3">
            <img src={bulb} alt="" />
            <p className="text-gray-700 text-base font-normal">
              No hidden fees. Pay only for what you use.
            </p>
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        disabled={isButtonDisabled}
        onClick={() => {
          navigate(`/checkout/${bike.id}`, {
            state: {
              startDate,
              endDate,
              selectedDelivery,
              selectedAddOns,
              days,
              bikeRentalPrice,
              addOnPrice,
              deliveryPrice,
              totalPrice,
            },
          })
           localStorage.setItem("state", JSON.stringify());
        }}
        className={`
    w-full py-4 rounded-full text-neutral-50 text-base font-normal font-[Poppins]
    ${
      isButtonDisabled
        ? "bg-zinc-400 cursor-not-allowed"
        : "bg-zinc-950 hover:bg-zinc-950/80 cursor-pointer"
    }
  `}
      >
        Continue Checkout
      </button>
    </div>
  );
};

/* ------------------------------------------------------------------ */

const DetailRow = ({ label, value }) => (
  <div className="flex items-center gap-6 pb-4 border-b border-zinc-200">
    <span className="w-44 text-zinc-700 text-base">{label}</span>
    <span className="text-zinc-700 text-base">{value}</span>
  </div>
);

const PriceRow = ({ label, value }) => (
  <div className="flex items-center gap-6 pb-4 border-b border-zinc-200">
    <span className="w-44 text-zinc-700 text-base">{label}</span>
    <span className="text-zinc-700 text-base">{value}</span>
  </div>
);

export default RentalSummary;
