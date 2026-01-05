import React from "react";
import { useLocation, useParams } from "react-router-dom";
import { useContext } from "react";
import { BikeDataContext } from "../data/BikesData";
import { ShieldCheck } from "lucide-react";

const ReviewRideDetails = ({
  isFormValid,
  onConfirm,
  setBookingData,
  fullAddress,
}) => {
  const { state } = useLocation();
  const { id } = useParams();
  const { bikes } = useContext(BikeDataContext);

  // FIND BIKE USING ID
  const bike = bikes.find((b) => b.id.toString() === id);

  if (!bike) return <h1>Bike Not Found</h1>;

  const {
    days,
    selectedDelivery,
    selectedAddOns,
    bikeRentalPrice,
    deliveryPrice,
    totalPrice,
  } = state;

  // FINAL BOOKING STATE TO SEND BACK TO PARENT
  const handleBooking = () => {
    const bookingState = {
      days,
      selectedDelivery,
      selectedAddOns,
      bikeRentalPrice,
      deliveryPrice,
      totalPrice,
      fullAddress,
      bikeTitle: bike.title, // ⭐ ADD THIS
      bikeImage: bike.img,
      bikeTagline: bike.tagline,
    };

    setBookingData(bookingState);
    isFormValid && onConfirm();
  };

  return (
    <div className="w-100 lg:w-96 p-6 bg-white rounded-3xl border border-zinc-200 flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
          Review Your Ride Details
        </h2>

        <div className="flex gap-8">
          <img
            src={bike.img}
            alt={bike.title}
            className="min-w-[100px] min-h-[100px] max-w-[100px] max-h-[100px] rounded-lg object-cover object-center"
          />

          <div>
            <h3 className="text-zinc-950 text-2xl font-semibold font-[Urbanist]">
              {bike.title}
            </h3>
            <p className="text-zinc-600 text-base font-normal font-[Poppins] leading-6">
              {bike.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="flex flex-col gap-4 text-zinc-700 text-base font-normal font-[Poppins] leading-6">
        <Row label="Rental Duration:" value={`${days} Days`} withBorder />

        <Row
          label="Pickup / Delivery:"
          value={selectedDelivery === "home" ? "Home Delivery" : "Pick Up"}
          withBorder
        />

        <h3 className="text-zinc-950 text-lg font-medium font-[Poppins]">
          Rental Summary
        </h3>

        <Row
          label={`Bike Rental (${days} days):`}
          value={`$${bikeRentalPrice}.00`}
        />

        {selectedAddOns.map((item) => (
          <Row key={item} label={item} value="$20.00" />
        ))}

        {selectedDelivery === "home" && (
          <Row label="Delivery Charge:" value={`$${deliveryPrice}.00`} />
        )}

        <Row
          label={
            <span className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
              Total Payable
            </span>
          }
          value={
            <span className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
              ${totalPrice}.00
            </span>
          }
        />
      </div>

      {/* Button */}
      <button
        onClick={() => {
          const bookingState = {
            days,
            selectedDelivery,
            selectedAddOns,
            bikeRentalPrice,
            deliveryPrice,
            totalPrice,
            fullAddress,
            bikeTitle: bike.title, // ⭐ ADD THIS
            bikeImage: bike.img,
            bikeTagline: bike.tagline,
          };

          onConfirm(bookingState); // <-- direct bhej do
        }}
        disabled={!isFormValid}
        className={`w-full py-4 rounded-full text-neutral-50 text-base font-normal font-[Poppins] ${
          !isFormValid
            ? "bg-zinc-600 cursor-not-allowed"
            : "bg-zinc-950 hover:bg-zinc-950/80 cursor-pointer"
        }`}
      >
        Confirm & Pay ${totalPrice}
      </button>

      {/* Footer Info */}
      <div className="flex flex-col justify-center items-center gap-2">
        <p className="text-zinc-500 text-xs font-medium font-[Poppins] text-center pb-2">
          You'll receive an SMS and email confirmation after payment.
        </p>
        <div>
          <ShieldCheck />
        </div>
        <p className="text-zinc-500 text-xs font-medium font-[Poppins] text-center">
          Secure payment processed with
          <br />
          end-to-end encryption.
        </p>
      </div>
    </div>
  );
};

const Row = ({ label, value, withBorder }) => (
  <div
    className={`flex justify-between items-center py-2 ${
      withBorder ? "border-b border-zinc-200 pb-4" : ""
    }`}
  >
    <span className="text-zinc-700">{label}</span>
    <span className="text-zinc-700">{value}</span>
  </div>
);

export default ReviewRideDetails;
