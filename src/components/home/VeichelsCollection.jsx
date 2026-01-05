import React from "react";
import VeichelBtn from "./VeichelBtn";

import Bike1 from "../../assets/Bike1.png";
import Bike2 from "../../assets/Bike2.png";
import Bike3 from "../../assets/Bike3.png";
import Bike4 from "../../assets/Bike4.jpg";
import Bike5 from "../../assets/Bike5.png";
import Bike6 from "../../assets/Bike6.png";
import Star from "../../assets/Star.svg";
import { Link } from "react-router-dom";

import { BikeDataContext } from "../../data/BikesData.jsx";
import { useContext } from "react";

import { ArrowUpRight } from "lucide-react";

const bikesData = [
  { id: 1, img: Bike1, title: "Urban Cruiser" },
  { id: 2, img: Bike2, title: "Mopads" },
  { id: 3, img: Bike3, title: "Urban Cruiser" },
  { id: 4, img: Bike4, title: "EV Bikes" },
  { id: 5, img: Bike5, title: "Cafe Racer" },
  { id: 6, img: Bike6, title: "Sports Bike" },
];

// =================================================
// 🚘 Reusable Card Component (UPDATED)
// =================================================
const VehicleCard = ({ bike }) => (
<div className="Viechel w-[320px] sm:w-72 md:w-74 lg:w-72 xl:w-100 2xl:w-96">



    <div className="Image mt-6 h-60 w-full rounded-3xl relative ">
      <img
        loading="lazy"
        src={bike.image || bike.img}
        alt={bike.title}
        className="object-cover object-center w-full h-full rounded-3xl cursor-pointer"
      />

      <div className="w-9 h-9 backdrop-blur-sm rounded-full bg-neutral-50/10 absolute top-4 right-6 flex items-center justify-center">
        <ArrowUpRight color="#ffffff" />
      </div>
    </div>

    <div className="Text flex flex-col gap-2 pt-4">
      <div className="flex justify-between">
        <h2 className="text-black text-2xl font-semibold font-[Urbanist]">
          {bike.title}
        </h2>

        <div className="flex items-center gap-1">
          <img loading="lazy" src={Star} alt="rating star" />
          <h3 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
            {bike.rating || "5.0"} (12)
          </h3>
        </div>
      </div>

      <div className="flex justify-between">
        <h2 className="text-black text-2xl font-semibold font-[Urbanist]">
          ${bike.price || 50} / Day
        </h2>

        <div className="flex items-center gap-1">
          <div className="w-2 h-2 bg-[#FAD221] rounded-full" />
          <h3 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
            Available
          </h3>
        </div>
      </div>
    </div>
  </div>
);

// =================================================
// 🚘 Main Section
// =================================================
const VeichelsCollection = () => {
  const { bikes } = useContext(BikeDataContext);

  // ⭐ Match local 6 bikes with REAL data
  const homeBikes = bikesData.map((b) => {
    const fullData = bikes.find((x) => x.id === b.id);
    return fullData ? { ...fullData, img: b.img } : b;
  });

  return (
    <section className="VeichelsSection px-4 sm:px-12 pt-10 md:pt-20 bg-gray-50 w-full max-w-[1500px] mx-auto">
      <div className="Heading my-5 md:my-10">
        <div className="content flex justify-center lg:justify-between items-center">
          <h2 className="text-zinc-950 text-3xl md:text-5xl font-medium md:font-semibold font-[Urbanist] text-center capitalize md:leading-[60px]">
            Our Rental <br className="sm:hidden" />
            Bike Collection
          </h2>
          <Link to="/search">
            <div className="btn hidden lg:flex justify-center items-center">
              <VeichelBtn />
            </div>
          </Link>
        </div>
      </div>

      <div
        className="
    grid 
    grid-cols-1 
    sm:grid-cols-2 
    lg:grid-cols-3 
    gap-6 
    md:gap-10 
    place-items-center
  "
      >
        {homeBikes.map((bike) => (
          <Link to={`/bike/${bike.id}`} key={bike.id}>
            <VehicleCard bike={bike} />
          </Link>
        ))}
      </div>

      <Link to="/search">
        <div className="btn flex items-center justify-center py-10 w-full lg:hidden">
          <VeichelBtn />
        </div>
      </Link>
    </section>
  );
};

export default VeichelsCollection;
