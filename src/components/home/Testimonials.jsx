import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useRef } from "react";
import Star from "../../assets/Star.svg";

import Ellipse1 from "../../assets/Ellipse 6041.svg";
import Ellipse2 from "../../assets/Ellipse 6048.svg";
import Ellipse3 from "../../assets/Ellipse 6050.svg";
import Ellipse4 from "../../assets/Ellipse 6044.svg";
import Ellipse5 from "../../assets/Ellipse 6045.svg";
import Ellipse6 from "../../assets/Ellipse 6046.svg";

const reviews = [
  {
    text: "Booked a mountain bike for a weekend trip. Delivered on time and in great condition! Great service and top-quality bikes. Everything was smooth from booking to delivery.",
    name: "Marvin McKinney",
    img: Ellipse1,
  },
  {
    text: "Loved how easy it was to schedule delivery and pickup. 100% recommend. Great service and top-quality bikes. Everything was smooth from booking to delivery.",
    name: "Kathryn Murphy",
    img: Ellipse2,
  },
  {
    text: "The bikes were in excellent condition and the customer service was outstanding. Will definitely use again! Great service and top-quality bikes. Everything was smooth from booking to delivery.",
    name: "Esther Howard",
    img: Ellipse3,
  },
  {
    text: "Amazing experience! The bike felt brand new and the support team was super helpful throughout. I'll absolutely rent again. Great service and top-quality bikes. Everything was smooth from booking to delivery.",
    name: "Eleanor Briggs",
    img: Ellipse4,
  },
  {
    text: "Great service and top-quality bikes. Everything was smooth from booking to delivery. Highly recommended Loved how easy it was to schedule delivery and pickup. 100% recommend.!",
    name: "Jordan Patel",
    img: Ellipse5,
  },
  {
    text: "Loved the whole experience! The bike was perfect and the customer service made everything hassle-free. Definitely choosing them again! Great service and top-quality bikes. Everything was smooth from booking to delivery.",
    name: "Lucas Reinhart",
    img: Ellipse6,
  },
];

// ⭐ Reusable component
const RatingCard = ({ text, name, img }) => (
  <div className="Rating mt-8 p-6 bg-white h-[400px] lg:h-[350px] w-full md:w-[48%] lg:w-[32%] rounded-3xl border border-zinc-100 flex shrink-0">
    <div className="flex flex-col justify-between gap-6 flex-1">
      {/* ⭐ Rating */}
      <div className="flex flex-col gap-5">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <img key={i} src={Star} className="w-8" alt="star" />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-zinc-600 text-lg font-normal font-[Poppins] leading-relaxed">
          {text}
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          className="w-14 h-14 rounded-full object-cover"
          src={img}
          alt="reviewer"
        />
        <div className="flex flex-col gap-1">
          <h3 className="text-zinc-950 text-xl font-semibold font-[Urbanist]">
            {name}
          </h3>
          <span className="text-zinc-600 text-sm font-medium font-[Poppins]">
            Bike Rider
          </span>
        </div>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const loopedReviews = [...reviews, ...reviews];
  useEffect(() => {
    const slider = sliderRef.current;

    const handleScroll = () => {
      const maxScroll = slider.scrollWidth / 2; // original list ka end
      const current = slider.scrollLeft;

      // If user reaches the end of duplicate list → jump to start
      if (current >= maxScroll) {
        slider.scrollLeft = current - maxScroll;
      }

      // If user reaches start of duplicate list → jump to end
      if (current <= 0) {
        slider.scrollLeft = current + maxScroll;
      }
    };

    slider.addEventListener("scroll", handleScroll);
    return () => slider.removeEventListener("scroll", handleScroll);
  }, []);

  const sliderRef = useRef(null);

  const getScrollAmount = () => {
    const width = window.innerWidth;

    if (width < 640) {
      // sm (mobile)
      return 385;
    } else if (width < 1024) {
      // md (tablet)
      return 370;
    } else if (width < 1280) {
      // lg
      return 405;
    } else if (width < 1400) {
      // xl
      return 410;
    } else {
      // 2xl and above
      return 470.5; // ⭐ change this!
    }
  };

  const slideLeft = () => {
    sliderRef.current.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth",
    });
  };

  const slideRight = () => {
    sliderRef.current.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth",
    });
  };

  return (
    <section className="Testimonials px-4 sm:px-12 pt-10 md:pt-20 w-full bg-gray-50 max-w-[1500px] mx-auto">
      {/* Heading */}
      <div className="Heading flex justify-between items-center">
        <h2 className="text-zinc-950 text-3xl font-medium font-[Urbanist] lg:text-5xl lg:font-semibold capitalize">
          What Our Customers Say
        </h2>

        {/* Buttons */}
        <div className="Btn flex gap-4">
          <button
            className="w-10 h-10 p-0.5 cursor-pointer rounded-lg  outline-1 outline-zinc-950 flex justify-center items-center transition-all duration-300 hover:bg-zinc-100 hover:scale-105 hover:shadow-md"
            onClick={slideLeft}
          >
            <ChevronLeft />
          </button>

          <button
            className="w-10 h-10 p-0.5 bg-zinc-950 cursor-pointer rounded-lg flex justify-center items-center transition-all duration-300 hover:bg-zinc-800 hover:scale-105 hover:shadow-md"
            onClick={slideRight}
          >
            <ChevronRight color="#ffffff" />
          </button>
        </div>
      </div>

      {/* ⭐ Cards */}
      <div className="overflow-hidden">
        <div
          ref={sliderRef}
          className="Ratings flex overflow-x-auto items-start py-5 gap-6"
        >
          {loopedReviews.map((review, i) => (
            <RatingCard key={i} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
