import React, { useState, useRef, useEffect } from "react";
import { SearchIcon, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const categories = [
  "Metro Glide",
  "Trail Master",
  "Mountain Hulk",
  "Spark Elite",
  "Bolt Electric",
  "Scooty Mini",
  "Scooter Rider",
];

const HeroSection2 = ({ onSearch }) => {
  const [Search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value); // 🚀 search ko parent me bhejo
  };

  const scrollRef = useRef(null);
  const InputRef = useRef(null);

  const location = useLocation(); // 👈 URL get karne ke liye

  const infiniteList = [...categories, ...categories, ...categories];

  // 🔥 FOCUS LOGIC — URL param detect
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("focus") === "true") {
      setTimeout(() => {
        InputRef.current?.focus();
      }, 100); // slight delay to wait for DOM
    }
  }, [location.search]);

  // 🔥 Infinite scroll logic (same as yours)
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const fullWidth = scroller.scrollWidth / 3;
    scroller.scrollLeft = fullWidth;

    const onScroll = () => {
      if (scroller.scrollLeft >= fullWidth * 2) {
        scroller.scrollLeft = fullWidth;
      } else if (scroller.scrollLeft <= 0) {
        scroller.scrollLeft = fullWidth;
      }
    };

    scroller.addEventListener("scroll", onScroll);
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="HeroSection pt-4 px-3 font-[Poppins] 2xl:max-w-[1500px] 2xl:mx-auto">
      <div
        className="
        heroimage w-full h-[600px]
        bg-[url('/src/assets/Heropic2.png')]
        lg:bg-[url('/src/assets/HeroPic.png')]
        bg-cover bg-center rounded-3xl
        px-5 py-6 sm:px-10 sm:py-10
        flex flex-col justify-end gap-8 overflow-hidden
      "
      >
        <div className="Content flex flex-col items-center gap-10">
          <div className="Text flex flex-col justify-center items-center gap-5 text-center lg:w-[616px]">
            <h2 className="text-neutral-50 text-3xl sm:text-5xl md:text-6xl font-medium lg:font-semibold font-[Urbanist]">
              Discover the Ride That Fits Your Lifestyle
            </h2>
            <p className="text-zinc-100 text-base leading-6 md:text-xl md:font-medium md:leading-8">
              Browse through a wide range of bikes from city commuters to
              weekend explorer
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-[620px] bg-neutral-50 p-4 rounded-3xl shadow-sm outline-1 outline-zinc-200 backdrop-blur-md flex items-center gap-3">
            <div className="w-6 h-6 flex items-center justify-center text-zinc-700">
              <SearchIcon />
            </div>

            <input
              ref={InputRef}
              onChange={handleSearch}
              type="text"
              value={Search}
              placeholder="Search For Bikes You Are Looking For"
              className="flex-1 bg-transparent text-lg text-zinc-700 placeholder:text-zinc-500 font-[Poppins] outline-none"
            />

            {/* 🔥 CROSS BUTTON — only when search not empty */}
            {Search.length > 0 && (
              <button
                onClick={() => {
                  setSearch("");
                  onSearch("");
                  InputRef.current?.focus(); // Make input active again
                }}
                className="text-zinc-500 hover:text-zinc-800 transition"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Mobile infinite scroll categories */}
          <div
            ref={scrollRef}
            className="Links flex gap-4 justify-start items-start overflow-x-auto scroll-pl-4 md:hidden"
          >
            {infiniteList.map((item, index) => (
              <div
               onClick={() => {
                  setSearch(item);
                  onSearch(item); // 🚀 search ko parent me bhejo
                }}
                key={index}
                className="h-8 p-4 bg-white/20 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-white/30 transition shrink-0"
              >
                <span className="text-white text-xs font-medium font-[Poppins]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop categories */}
          <div className="Links hidden md:flex gap-4 justify-center">
            {categories.map((item, index) => (
              <div
                onClick={() => {
                  setSearch(item);
                  onSearch(item); // 🚀 search ko parent me bhejo
                }}
                key={index}
                className="h-8 p-4 bg-white/20 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-white/30 transition shrink-0"
              >
                <span className="text-white text-xs font-medium font-[Poppins]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection2;
