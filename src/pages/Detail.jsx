import React, { useContext, useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";

import Profile1 from "../assets/Ellipse 6041.svg";
import Profile2 from "../assets/Ellipse 6048.svg";
import Profile3 from "../assets/Ellipse 6044.svg";

import Testimonials from "../components/home/Testimonials.jsx";
import Footer from "../components/home/Footer.jsx";

import Star from "../assets/Star.svg";

import { BikeDataContext } from "../data/BikesData";

import {
  ChevronLeft,
  ChevronRight,
  CircleArrowLeft,
  CircleArrowRight,
} from "lucide-react";

const Detail = () => {
  const { id } = useParams();
  const { bikes } = useContext(BikeDataContext);

  // ---- Safe bike lookup ----
  const bike =
    bikes.find((b) => b.dynamicId === id) ||
    bikes.find((b) => b.id?.toString() === id);

  // ---- Show fallback ----
  if (!bike)
    return (
      <h1 className="text-center py-20 text-2xl md:text-4xl font-medium text-zinc-500 flex justify-center items-center">
        Bike Not Found
      </h1>
    );

  // ---- Safe images ----
  const images = bike.images && bike.images.length > 0 ? bike.images : [""];

  const [imgIndex, setImgIndex] = useState(0);
  const [fade, setFade] = useState(false);

  const handleImgChange = (type) => {
    if (images.length <= 1) return;

    setFade(true);
    setTimeout(() => {
      setImgIndex((prev) =>
        type === "next"
          ? (prev + 1) % images.length
          : prev === 0
          ? images.length - 1
          : prev - 1
      );
      setFade(false);
    }, 200);
  };

  // ---- Random bikes ----
  const randomBikes = bikes
    .filter((b) => b.id !== bike.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 10);

  // ---- Slider logic ----
  const sliderRef = useRef(null);

  const getScrollAmount = () => {
    const width = window.innerWidth;
    if (width < 640) {
      // sm (mobile)
      return 395;
    } else if (width < 1024) {
      // md (tablet)
      return 390;
    } else if (width < 1280) {
      // lg
      return 405;
    } else if (width < 1400) {
      // xl
      return 405;
    } else {
      // 2xl and above
      return 480.5; // ⭐ change this!
    }
  };

  const slideLeft = () => {
    sliderRef.current?.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth",
    });
  };

  const slideRight = () => {
    sliderRef.current?.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth",
    });
  };

  return (
    <>
      <main>
        <section className="DetailSection px-4 pt-6 sm:px-6 font-[Poppins] 2xl:max-w-[1500px] 2xl:mx-auto">
          <div className="flex flex-col justify-center items-center lg:flex-row gap-10">
            {/* LEFT IMAGE */}
            <div
              className={`Image w-full sm:w-160 md:w-170 lg:w-160 h-96 lg:h-[456px]  
              bg-center bg-cover rounded-2xl relative 
              transition-opacity duration-500 
              ${fade ? "opacity-0" : "opacity-100"}`}
              style={{ backgroundImage: `url(${images[imgIndex]})` }}
            >
              <div
                className="absolute top-[50%] lg:right-5 right-3 cursor-pointer"
                onClick={() => handleImgChange("next")}
              >
                <CircleArrowRight color="#ffffff" />
              </div>

              <div
                className="absolute top-[50%] lg:left-5 left-3 cursor-pointer"
                onClick={() => handleImgChange("prev")}
              >
                <CircleArrowLeft color="#ffffff" />
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="max-w-2xl flex flex-col lg:h-[456px] gap-8 pb-10 border-b-2 sm:ml-10 md:ml-0 border-zinc-200 sm:justify-center">
              {/* Title + Rating */}
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start lg:items-center justify-between">
                <h1 className="text-zinc-950 text-3xl font-medium font-[Urbanist] lg:text-4xl lg:font-semibold whitespace-nowrap">
                  {bike.name}
                </h1>

                <div className="flex items-center gap-5">
                  <div className="flex -space-x-4">
                    <img src={Profile1} className="w-12 h-12 rounded-full" />
                    <img src={Profile2} className="w-12 h-12 rounded-full" />
                    <img src={Profile3} className="w-12 h-12 rounded-full" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400 text-xl">★★★★★</div>
                      <span className="text-zinc-700 font-medium">
                        {bike.rating}.0
                      </span>
                    </div>
                    <p className="text-zinc-600 text-sm">
                      Trusted by 250+ happy customer
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtitle + Features */}
              <div className="flex flex-col md:flex-row justify-center md:justify-start items-start">
                <div className="flex flex-col gap-3 justify-center items-center">
                  <h2 className="text-zinc-950 text-base font-medium font-[Poppins] leading-6">
                    {bike.tagline}
                  </h2>

                  <p className="text-zinc-600 text-sm italic">
                    Built for everyday adventures – rent it your way.
                  </p>

                  <div className="flex items-center gap-4 whitespace-nowrap">
                    <span className="text-zinc-600 text-sm lg:text-xl border-r-2 pr-3 border-zinc-300">
                      Two Seater
                    </span>

                    <span className="text-zinc-600 text-sm lg:text-xl border-r-2 pr-3 border-zinc-300">
                      {bike.features?.[1]}
                    </span>

                    <span className="text-zinc-600 text-sm lg:text-xl">
                      {bike.features?.includes("2023 Model")
                        ? "2023 Model"
                        : "2022 Model"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center w-fit px-4 py-2 my-6 bg-white border border-zinc-200 rounded-xl">
                  <span className="text-sm font-medium text-zinc-950">
                    {bike.available ? "Available Now" : "Not Available"}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-zinc-600 text-base leading-6">
                {bike.description}
              </p>

              {/* Price + Buttons */}
              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex justify-between items-center sm:items-start sm:justify-start gap-6 w-full sm:w-auto">
                  <div className="flex items-end gap-2">
                    <span className="text-zinc-950 text-3xl lg:text-5xl font-semibold whitespace-nowrap">
                      ${bike.pricePerDay}
                    </span>
                    <span className="text-zinc-600 text-sm lg:text-base">
                      / Per Day
                    </span>
                  </div>

                  <Link to={`/bikebooking/${bike.id}`}>
                    {" "}
                    <button className="px-10 py-4 bg-zinc-950 rounded-full text-white hover:bg-zinc-800/90 transition whitespace-nowrap cursor-pointer">
                      Rent This Bike
                    </button>
                  </Link>
                </div>

                <div className="flex flex-col items-end">
                  <p className="text-sm font-medium text-zinc-950">
                    Or Book By Call
                  </p>
                  <p className="text-zinc-600 text-base">(+1) 2345678901</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div></div>
          </div>
        </section>
        <Testimonials />
        {/* Similar Bikes */}
        <section className="SimilarBikes px-4 sm:px-12 pt-10 md:pt-20 w-full bg-gray-50 max-w-[1500px] mx-auto">
          <div className="Heading flex justify-between items-center pb-8">
            <h2 className="text-zinc-950 text-3xl lg:text-5xl font-semibold">
              More Similar Bikes
            </h2>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={slideLeft}
                className="w-10 h-10 cursor-pointer rounded-lg outline outline-1 outline-zinc-950 flex justify-center items-center transition hover:bg-zinc-100 hover:scale-105 hover:shadow-md"
              >
                <ChevronLeft />
              </button>

              <button
                onClick={slideRight}
                className="w-10 h-10 bg-zinc-950 cursor-pointer rounded-lg flex justify-center items-center transition hover:bg-zinc-800 hover:scale-105 hover:shadow-md"
              >
                <ChevronRight color="#ffffff" />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="Bikes flex overflow-x-auto scrollbar-hide gap-10"
          >
            {randomBikes.map((items) => (
              <div
                key={items.id}
                className="Bike w-[99%] sm:w-[48%] md:w-[48%] max-w-[440px] px-5 cursor-pointer shrink-0"
              >
                <Link to={`/bike/${items.id}`}>
                  <div className="Image flex justify-center items-center">
                    <img
                      src={items.img}
                      alt=""
                      className="h-60 w-full rounded-3xl object-cover"
                    />
                  </div>
                </Link>

                <div className="Text flex justify-between items-center pt-3">
                  <div>
                    <h2 className="text-black text-2xl font-semibold whitespace-nowrap">
                      {items.title}
                    </h2>
                    <h2 className="text-black text-xl font-medium whitespace-nowrap">
                      <span>${items.pricePerDay}</span> / Day
                    </h2>
                  </div>

                  <div className="flex flex-col gap-2 items-center">
                    <div className="flex gap-3 items-center">
                      <img src={Star} alt="" />
                      <h2>
                        <span>{items.rating}</span> (12)
                      </h2>
                    </div>
                    <div className="flex gap-3 items-center">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                      <h2 className="text-zinc-950 text-xl font-medium">
                        {items.availability}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default Detail;
