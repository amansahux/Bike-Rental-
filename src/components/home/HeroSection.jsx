import React from "react";

import Ellipse from "../../assets/Ellipse 6044.svg";
import Ellipse2 from "../../assets/Ellipse 6045.svg";
import Ellipse3 from "../../assets/Ellipse 6046.svg";
import Star from "../../assets/Star.svg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="HeroSection pt-4 px-4 sm:px-6 font-[Poppins] max-w-[1500px] mx-auto">
      <div
        className="
          heroimage w-full h-[600px]
          bg-[url('/src/assets/SmallHero.png')]
          lg:bg-[url('/src/assets/BigHero.png')]
          bg-cover bg-center rounded-3xl
          px-5 py-6 sm:px-10 sm:py-10
          flex flex-col justify-center gap-8
        "
      >
        {/* ⭐ Top Section — Ratings */}
        <div className="top flex items-center gap-4">
          <div className="img flex">
            <img loading="lazy" src={Ellipse} alt="" />
            <img
              loading="lazy"
              src={Ellipse2}
              alt=""
              className="-translate-x-5"
            />
            <img
              loading="lazy"
              src={Ellipse3}
              alt=""
              className="-translate-x-10"
            />
          </div>

          <div className="text">
            <div className="Stars flex items-center">
              {[1, 2, 3, 4, 5].map((i) => (
                <img key={i} loading="lazy" src={Star} alt="star" />
              ))}
              <h2 className="text-white text-base font-medium ml-2">5.0</h2>
            </div>

            <h3 className="text-white text-xs font-normal italic">
              Trusted by 250+ happy customer
            </h3>
          </div>
        </div>

        {/* 📄 Bottom Section — Text + Buttons */}
        <div className="bottom flex flex-col items-start gap-10">
          {/* Heading / Paragraph */}
          <div className="Text flex flex-col gap-5 w-[90%] md:w-[624px]">
            <h2
              className="
              text-neutral-50
              text-3xl sm:text-5xl md:text-6xl
              font-medium lg:font-semibold
              font-[Urbanist]
            "
            >
              Rent a Bike. Get It Delivered. Ride Freely.
            </h2>

            <p
              className="
              text-zinc-100 text-base leading-6
              md:text-xl md:font-medium md:leading-8
            "
            >
              Discover top-rated bikes in your city. Customize your rental and
              get it delivered to your doorstep—easy, fast, and reliable.
            </p>
          </div>

          {/* Buttons */}
          <div className="Btn flex flex-col sm:flex-row items-start gap-5 w-full">
            <button
              onClick={() => navigate(`/search`)}
              className=" 
                w-full sm:w-auto
                text-zinc-950 text-base
                bg-white hover:bg-white/90
                px-10 sm:px-16 py-4
                rounded-[999px]
                transition-all duration-300
              "
            >
              Browse All Bikes
            </button>

            <button
              onClick={() => navigate(`/search`)}
              className="
                w-full sm:w-auto
                text-neutral-50 text-base
                px-10 sm:px-16 py-4
                rounded-[999px] border-2 border-white
                hover:bg-white/90 hover:text-black/90
                transition-all duration-300 ease-linear
              "
            >
              Book Your Ride
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
