import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { BikeDataContext } from "../data/BikesData";
import { useLocation } from "react-router-dom";
import MailVector from "../assets/MailVector.svg";
import CallVector from "../assets/ic_baseline-phone.svg";
import TimeVector from "../assets/TimeVector.svg";
import { useNavigate } from "react-router-dom";

import {
  ChevronRight,
  Locate,
  Mail,
  Map,
  MapPin,
  Navigation,
  UserRound,
  CalendarDays,
  Pencil,
  CircleCheckBig,
} from "lucide-react";
import flag from "../assets/flagpack_us.svg";
import PaymentOptions from "../components/PaymentOptions";
import Footer from "../components/home/Footer";
import ReviewRideDetails from "../components/ReviewRideDetails";

const PaymentPage = () => {
  // User Detail
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("+ ");
  const [email, setEmail] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pinCode, setPinCode] = useState("");

  const [showOrderPopup, setShowOrderPopup] = useState(false);

  const navigate = useNavigate();

const handleConfirmOrder = (bookingData) => {
  if (isFormValid) {
    setShowOrderPopup(true);

    setTimeout(() => {
      setShowOrderPopup(false);

      navigate(`/Trackorder/${id}`, {
        state: bookingData,   // <-- now NOT NULL
      });
    }, 2000);
  }
};


  const { state } = useLocation();

  const { id } = useParams();
  const { bikes } = useContext(BikeDataContext);

  const bike = bikes.find((b) => b.id.toString() === id);
  const { startDate, endDate, selectedDelivery, selectedAddOns } = state || {};

  const [bookingData, setBookingData] = useState(null);

  // Convert to Date
  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  // Calculate rental days (Inclusive)
  let days = 0;
  if (start && end) {
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    days = diffDays + 1; // 🔥 inclusive
  }

  // Valid Form
  const isFormValid =
    fullName.trim() !== "" &&
    mobile.trim().length === 10 &&
    email.trim() !== "" &&
    fullAddress.trim() !== "" &&
    addressLine.trim() !== "" &&
    landmark.trim() !== "" &&
    pinCode.trim().length === 6;
  // Date Formet
  const formatFullDate = (dateString) => {
    if (!dateString) return "";

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const date = new Date(dateString);
    const month = months[date.getMonth()];
    const day = date.getDate();

    return `${month} ${day}`;
  };

  return (
    <main>
      <section className="PaymentSection px-5 sm:px-12 py-10 md:py-20 bg-gray-50 w-full max-w-[1500px] mx-auto">
        <div className="Content flex flex-col xl:flex-row items-center xl:items-start justify-start lg:justify-center gap-10 lg:gap-30 ">
          <div className="LeftSide w-full lg:w-[65%]">
            <div className="Top flex flex-col gap-6">
              <div className="Path flex items-center whitespace-nowrap text-zinc-600 text-xs font-medium font-[Poppins] lg:text-zinc-600 lg:text-base lg:font-normal lg:leading-6  ">
                <span className="hidden sm:inline-block"> Home</span>
                <span className="hidden sm:inline-block ">
                  <ChevronRight />
                </span>
                <span>Bikes</span>
                <span>
                  <ChevronRight />
                </span>
                <span>{bike.title}</span>
                <span>
                  <ChevronRight />
                </span>
                <span>Customize Rental</span>
                <span>
                  <ChevronRight />
                </span>
                <span className="text-zinc-950">Checkout</span>
              </div>
              <div className="Heading">
                <h2 className="text-zinc-950 text-3xl font-medium font-[Urbanist] lg:text-zinc-950 md:text-4xl lg:text-5xl lg:font-semibold capitalize lg:leading-[60px]">
                  You’re Almost there!
                </h2>
              </div>
              <div className="Para">
                <p className="text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                  Filled all the details below and get your selected bike
                  deliver.
                </p>
              </div>
            </div>
            <div className="Main flex flex-col gap-6">
              <div className="Heading pt-6">
                <h2 className="text-zinc-950 text-2xl font-semibold font-[Urbanist] md:text-2xl md:font-semibold">
                  Customer Details
                </h2>
              </div>
              <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="FullName"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Full Name
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <UserRound />
                    <input
                      type="Text"
                      placeholder="Full Name"
                      id="FullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full outline-none text-zinc-900 font-[Poppins]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="MobileNumber"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Mobile Number
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <img src={flag} alt="" />
                    <input
                      type="number"
                      placeholder="Mobile Number"
                      id="MobileNumber"
                      value={`${mobile}`}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full outline-none text-zinc-900 font-[Poppins] "
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label
                  htmlFor="EmailAddress
"
                  className="text-zinc-950 text-sm font-medium font-[Poppins]"
                >
                  Email Address
                </label>

                <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                  <Mail />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address
"
                    id="EmailAddress
"
                    className="w-full outline-none text-zinc-900 font-[Poppins]"
                  />
                </div>
              </div>

              <div className="Heading">
                <h2 className="text-zinc-950 text-2xl font-semibold font-[Urbanist] md:text-2xl md:font-semibold">
                  Delivery Address
                </h2>
              </div>

              <div className="flex flex-col gap-6 lg:flex-row  lg:gap-8">
                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="FullAddress"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Full Address
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <Map />
                    <input
                      type="Text"
                      placeholder="Full Address"
                      id="FullAddress"
                      value={fullAddress}
                      onChange={(e) => setFullAddress(e.target.value)}
                      className="w-full outline-none text-zinc-900 font-[Poppins]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="AddressLine"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Address Line
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <MapPin />
                    <input
                      type="Text"
                      placeholder="Full Address"
                      id="AddressLine"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="w-full outline-none text-zinc-900 font-[Poppins]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 lg:flex-row lg:gap-8  ">
                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="LandMark"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Land Mark
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <Navigation />
                    <input
                      type="Text"
                      placeholder="Land Mark"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      id="LandMark"
                      className="w-full outline-none text-zinc-900 font-[Poppins]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 w-full lg:w-[50%]">
                  <label
                    htmlFor="PinCode"
                    className="text-zinc-950 text-sm font-medium font-[Poppins]"
                  >
                    Pin Code
                  </label>

                  <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                    <Locate />
                    <input
                      type="number"
                      placeholder="Pin Code"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      id="PinCode"
                      className="w-full outline-none text-zinc-900 font-[Poppins]"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="Main2 pt-10">
              <div className="Heading pb-4">
                <h2 className="text-zinc-950 text-xl font-medium font-[Urbanist] md:text-2xl md:font-semibold">
                  Rental Date & Time
                </h2>
              </div>
              <div className="Main ">
                <div className="w-full p-4 bg-white rounded-2xl border border-zinc-200 flex flex-col  gap-3">
                  {/* Date Range */}
                  <div className="flex items-start sm:items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-zinc-900" />

                    <p className="text-zinc-950 text-sm font-medium font-[Poppins]">
                      {formatFullDate(startDate)}, 12:00 PM –
                      {formatFullDate(endDate)} 6:00 PM
                    </p>
                  </div>

                  {/* Package + Edit */}
                  <div className="flex items-center justify-between">
                    <p className="text-zinc-500 text-base font-normal font-[Poppins] leading-6">
                      {days} Days Rental Package
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="Main3 pt-10">
              <div className="Heading pb-4">
                <h2 className="text-zinc-950 text-xl font-medium font-[Urbanist] md:text-2xl md:font-semibold">
                  Payment Option ( Secure & Easy )
                </h2>
              </div>
              <div className="main">
                <PaymentOptions />
              </div>
            </div>
            <div className="Main4 pt-10">
              <div className="Heading pb-6">
                <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8 md:text-2xl md:font-semibold">
                  Secure Booking Summary
                </h2>
              </div>
              <div className="Contents flex flex-col gap-4">
                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Instant Booking Confirmation
                  </p>
                </div>

                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    Verified and Sanitized Bikes
                  </p>
                </div>

                <div className="Content flex items-center gap-3">
                  <div>
                    <CircleCheckBig />
                  </div>
                  <p className="text-zinc-600 text-base font-medium font-[Poppins] leading-6">
                    On-Time Delivery Guarantee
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
            <div className="Help hidden  py-10 xl:flex flex-col gap-3">
              <div className="Heading">
                <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
                  Need Help
                </h2>
              </div>
              <div className="flex w-full gap-12 whitespace-nowrap">
                {/* Email */}
                <div className="flex items-center gap-3.5">
                  <img src={MailVector} alt="" />
                  <h3 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
                    Email Address:
                    <span className="text-zinc-600 text-base font-normal font-[Poppins] leading-6 ml-1">
                      Your@gmail.com
                    </span>
                  </h3>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3.5">
                  <img src={CallVector} alt="" />
                  <h3 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
                    Phone Number:
                    <span className="text-zinc-600 text-base font-normal font-[Poppins] leading-6 ml-1">
                      +1 1234567890
                    </span>
                  </h3>
                </div>

                {/* Business Hours */}
                <div className="flex items-center gap-3.5">
                  <img src={TimeVector} alt="" />
                  <h3 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
                    Business Hours:
                    <span className="text-zinc-600 text-base font-normal font-[Poppins] leading-6 ml-1">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </span>
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className="RightSide">
            <ReviewRideDetails
              isFormValid={isFormValid}
               onConfirm={handleConfirmOrder}
              setBookingData={setBookingData}
                fullAddress={fullAddress}
            />
          </div>
        </div>
      </section>
      {showOrderPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[9999]">
          <div className="animate-popup bg-white px-10 py-8 rounded-2xl shadow-xl flex flex-col items-center gap-3">
            <span className="text-green-600 text-4xl font-bold font-[Urbanist]">
              ✔ Order Confirmed
            </span>
            <p className="text-zinc-600 text-lg font-[Poppins]">
              Your booking is successful!
            </p>
          </div>
        </div>
      )}
      <Footer />
    </main>
  );
};

export default PaymentPage;
