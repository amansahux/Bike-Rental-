import React from "react";

import Bike1 from "../../assets/Ellipse 6047.svg";
import Bike2 from "../../assets/Ellipse 60499.svg";
import Bike3 from "../../assets/Ellipse 6049.svg";
import Bike4 from "../../assets/Ellipse 6051.svg";
import Bike5 from "../../assets/Ellipse 6052.svg";
import Bike6 from "../../assets/Ellipse 6053.svg";

const categories = [
  { img: Bike1, title: "Simple Bikes" },
  { img: Bike2, title: "Mountain Bikes" },
  { img: Bike3, title: "Mens Bike" },
  { img: Bike4, title: "Gear Bikes" },
  { img: Bike5, title: "Scooters" },
  { img: Bike6, title: "EV Bikes" },
];

const RentalCategory = () => {
  return (
    <section className="RentalCategory pt-10 md:pt-20 px-4 sm:px-6 font-[Poppins] bg-gray-50 max-w-[1500px] mx-auto">

      {/* Heading */}
      <div className="Heading flex items-center justify-center my-5">
        <h2
          className="
            text-zinc-950 text-3xl md:text-5xl
            font-medium md:font-semibold
            font-[Urbanist] text-center capitalize
            md:leading-[60px]
          "
        >
          Our Rental Category
        </h2>
      </div>

      {/* Scrollable Category List */}
      <div
        className="
          Categories flex items-center gap-6 mt-6
          overflow-x-auto scroll-smooth
          justify-start lg:justify-between xl:justify-evenly
        "
      >
        {categories.map((cat, index) => (
          <div
            key={index}
            className="Category cursor-pointer flex flex-col items-center shrink-0 gap-2"
          >
            <img
              loading="lazy"
              src={cat.img}
              alt={cat.title}
              className=""
            />
            <h3 className="text-zinc-800 text-base font-medium leading-6">
              {cat.title}
            </h3>
          </div>
        ))}
      </div>

    </section>
  );
};

export default RentalCategory;
