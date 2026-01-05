import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { BikeDataContext } from "../data/BikesData";
import { useContext } from "react";
import { CalendarDays, ChevronRight } from "lucide-react";
import Calendar from "../components/Calender";
import bulb from "../assets/ion_bulb.svg";
import DeliveryOption from "../components/DeliveryOption";
import AddOnOption from "../components/AddOnOption";
import Footer from "../components/home/Footer.jsx";
import RentalSummary from "../components/RentalSummary";
const BikeBookingCalender = () => {
  const { id } = useParams();
  const { bikes } = useContext(BikeDataContext);
  const [StartDate, setStartDate] = useState("");
  const [EndDate, setEndDate] = useState("");
  const [selected, setSelected] = useState("home");
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const bike = bikes.find((b) => b.id.toString() === id);

  const addOns = [
    { id: "Hemet", label: "Hemet", price: "$20 Extra" },
    { id: "Phone Holder", label: "Phone Holder", price: "$20 Extra" },
    { id: "Lock", label: "Lock", price: "$20 Extra" },
    { id: "Battery", label: "Extra Battery Pack", price: "$20 Extra" },
    { id: "Gloves", label: "Riding Gloves", price: "$20 Extra" },
  ];

  const toggleAddOn = (id) => {
    setSelectedAddOns(
      (prev) =>
        prev.includes(id)
          ? prev.filter((item) => item !== id) // remove if exists
          : [...prev, id] // add if not exists
    );
  };

  if (!bike) {
    return (
      <h1 className="text-center py-20 text-2xl md:text-4xl font-medium text-zinc-500 flex justify-center items-center">
        Bike Not Found
      </h1>
    );
  }
  return (
    <main>
      <section className="CalendarSection px-5 sm:px-12 pt-10 md:pt-20 bg-gray-50 w-full max-w-[1500px] mx-auto">
        <div className="Content flex flex-col xl:flex-row  items-center xl:items-start justify-center gap-10 lg:gap-30">
          <div className="LeftSide">
            <div className="Top">
              <div className="Head flex flex-col gap-5">
                <div className="Path  flex items-center text-zinc-600 text-xs font-medium font-[Poppins] lg:text-zinc-600 lg:text-base lg:font-normal lg:leading-6">
                  <span> Home</span>
                  <span>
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
                  <span className="text-zinc-950 ">Customize Rental</span>
                </div>
                <div className="Heading">
                  <h2 className="text-zinc-950 text-3xl font-medium font-[Urbanist] md:text-4xl  lg:text-zinc-950 lg:text-5xl lg:font-semibold  capitalize lg:leading-[60px]">
                    Customize Your Ride, Your Way
                  </h2>
                </div>
                <div className="Para text-zinc-500 text-base font-normal font-[Poppins] leading-6 md:max-w-[764px]">
                  <p>
                    Set your rental duration, pick your delivery option, and
                    select add-ons to suit your adventure. Transparent pricing,
                    no surprise.
                  </p>
                </div>
              </div>
              <div className="Content">
                <div className="main1  ">
                  <div className="heading text-zinc-950 text-2xl font-semibold font-[Urbanist] py-5">
                    <h2>
                      How long do you need the <br className="md:hidden" /> bike
                      for?
                    </h2>
                  </div>
                  <div className="main flex flex-col gap-6 sm:items-start">
                    <div className="Inputs flex flex-col gap-6  sm:flex-row lg:gap-8 w-full md:max-w-[764px]">
                      <div className="flex flex-col gap-3 sm:w-[40%] md:w-[42%] lg:w-[48%]">
                        <label
                          htmlFor="start_date"
                          className="text-zinc-950 text-sm font-medium font-[Poppins]"
                        >
                          Start Date
                        </label>
                        <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white">
                          <CalendarDays />

                          <input
                            value={StartDate}
                            onChange={(e) => {
                              setStartDate(e.target.value);
                            }}
                            type="date"
                            id="start_date"
                            className=" w-full outline-none text-zinc-900 font-[Poppins] appearance-none [&::-webkit-clear-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-calendar-picker-indicator]:hidden"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:w-[40%] md:w-[42%] lg:w-[48%]">
                        <label
                          htmlFor="start_date"
                          className="text-zinc-950 text-sm font-medium font-[Poppins]"
                        >
                          End Date
                        </label>
                        <div className="flex items-center gap-3 px-4 py-3 border border-zinc-300 rounded-xl bg-white">
                          <CalendarDays />

                          <input
                            value={EndDate}
                            onChange={(e) => {
                              setEndDate(e.target.value);
                            }}
                            type="date"
                            id="start_date"
                            className=" w-full outline-none text-zinc-900 font-[Poppins] appearance-none [&::-webkit-clear-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-calendar-picker-indicator]:hidden"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Calendar
                        setStartDate={setStartDate}
                        setEndDate={setEndDate}
                      />
                    </div>

                    <div className="flex gap-2 items-start pl-2">
                      <img src={bulb} alt="" />
                      <p className="text-zinc-500 text-sm font-medium font-[Poppins]">
                        You can rent for a few hours or several days—flexible as
                        your plan!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="Bottom py-10 md:pb-20">
              <div className="Section1">
                <div className="heading1 py-5">
                  <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
                    Delivery Made Easy
                  </h2>
                </div>
                <div className="Content1">
                  <div className="flex flex-col md:flex-row md:gap-8 gap-6">
                    <DeliveryOption
                      label="Home Delivery"
                      price="$20 Extra"
                      description="We will deliver your bike right to your doorstep."
                      selected={selected === "home"}
                      onSelect={() => setSelected("home")}
                    />

                    <DeliveryOption
                      label="Pick Up"
                      price="Free"
                      description="Pick up your bike from our nearest station."
                      selected={selected === "pickup"}
                      disabled={true} // 🔥 disable
                      onSelect={() => {}} // 🔥 no action
                      className="opacity-10 cursor-not-allowed" // 🔥 fade + no pointer
                    />
                  </div>
                </div>
              </div>
              <div className="Section2 pt-16">
                <div className="Heading pb-5">
                  <h2 className="text-zinc-950 text-xl font-medium font-[Poppins] leading-8">
                    Enhance Your Ride
                  </h2>
                </div>
                <div>
                  <div className="flex flex-col gap-3 w-full">
                    {addOns.map((item) => (
                      <AddOnOption
                        key={item.id}
                        label={item.label}
                        price={item.price}
                        selected={selectedAddOns.includes(item.id)}
                        onToggle={() => toggleAddOn(item.id)}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2 items-start pt-5 pl-2">
                    <img src={bulb} alt="" />
                    <p className="text-zinc-500 text-sm font-medium font-[Poppins]">
                      Safety and convenience first—add what you need, remove
                      what you don't.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="RightSide">
            <RentalSummary
              bike={bike}
              startDate={StartDate}
              endDate={EndDate}
              selectedDelivery={selected}
              selectedAddOns={selectedAddOns}
            />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default BikeBookingCalender;
