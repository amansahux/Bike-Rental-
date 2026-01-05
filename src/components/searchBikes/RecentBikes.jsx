import React, { useContext, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Vector from "../../assets/Vector.svg";
import { Link } from "react-router-dom";

import Star from "../../assets/Star.svg";
import Filter from "./Filter";

// ⬅️ Correct import
import { BikeDataContext } from "../../data/BikesData";

const RecentBikes = ({ search }) => {
  // ⬅️ Yahan se data aa raha h context se
  const { bikes } = useContext(BikeDataContext);
  const bikesData = bikes; // 🟡 Corrected line to use bikes from context

  const [selectedBikes, setSelectedBikes] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [price, setPrice] = useState(200);
  const [availableOnly, setAvailableOnly] = useState(false);

  const [FilterIcon, setFilterIcon] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const bikesPerPage = 8;

  const indexOfLastBike = currentPage * bikesPerPage;
  const indexOfFirstBike = indexOfLastBike - bikesPerPage;

  // ❤️ ALL FILTERS + SEARCH USING CONTEXT DATA
  const filteredBikes = bikesData
    .filter((bike) =>
      selectedBikes.length > 0 ? selectedBikes.includes(bike.type) : true
    )
    .filter((bike) =>
      selectedRatings.length > 0
        ? selectedRatings.includes(`${bike.rating} Star`)
        : true
    )
    .filter((bike) => (availableOnly ? bike.available : true))
    .filter((bike) => bike.price <= price)
    .filter((bike) =>
      search ? bike.title.toLowerCase().includes(search.toLowerCase()) : true
    );

  const currentBikes = filteredBikes.slice(indexOfFirstBike, indexOfLastBike);
  const totalPages = Math.ceil(filteredBikes.length / bikesPerPage);

  const VehicleCard = ({ bike }) => {
    return (
      <Link to={`/bike/${bike.dynamicId}`} className="block">
        <div className="Viechel w-full sm:w-80 md:w-70 xl:w-100 2xl:w-120">
          <div className="Image mt-6 h-60 w-full rounded-3xl relative">
            <img
              loading="lazy"
              src={bike.img}
              alt={bike.title}
              className="object-cover w-full h-full rounded-3xl cursor-pointer"
            />

            <div className="w-9 h-9 backdrop-blur-sm rounded-full bg-neutral-50/10 absolute top-4 right-6 flex items-center justify-center">
              <ArrowUpRight color="#ffffff" />
            </div>
          </div>

          <div className="Text flex flex-col gap-2 pt-4">
            <div className="flex justify-between">
              <h2 className="text-black text-2xl font-semibold">
                {bike.title}
              </h2>

              <div className="flex items-center gap-1">
                <img src={Star} alt="rating star" />
                <h3 className="text-zinc-950 text-base font-medium">
                  {bike.rating}.0 (12)
                </h3>
              </div>
            </div>

            <div className="flex justify-between">
              <h2 className="text-black text-2xl font-semibold">
                ${bike.price} / Day
              </h2>
              <div className="flex items-center gap-1">
                <div
                  className={`w-2 h-2 rounded-full ${
                    bike.available ? "bg-[#22c55e]" : "bg-red-500"
                  }`}
                />
                <h3 className="text-base font-medium">
                  {bike.available ? "Available" : "Not Available"}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className="RecentBike px-4 sm:px-12 pt-10 md:pt-20 bg-gray-50 max-w-[1500px] mx-auto">
      <div className="Heading flex justify-between items-center px-3 my-10 lg:hidden">
        <h1 className="text-zinc-950 text-3xl font-medium">
          Recent Added Bikes
        </h1>
        <div className="w-14 h-14 bg-white rounded-2xl outline outline-zinc-200 flex justify-center items-center">
          <img src={Vector} alt="" onClick={() => setFilterIcon(!FilterIcon)} />
        </div>
      </div>

      <div className="BikeContent lg:flex lg:justify-between">
        {/* DESKTOP FILTER */}
        <div className="hidden lg:block">
          <Filter
            selectedBikes={selectedBikes}
            setSelectedBikes={setSelectedBikes}
            selectedRatings={selectedRatings}
            setSelectedRatings={setSelectedRatings}
            price={price}
            setPrice={setPrice}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
          />
        </div>
        {/* ------------------- MOBILE FILTER BACKDROP ------------------- */}
        <div
          className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
            FilterIcon
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setFilterIcon(false)}
        ></div>

        {/* ------------------- MOBILE FILTER SIDEBAR ------------------- */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 p-6 transition-transform duration-300 lg:hidden ${
            FilterIcon ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="text-2xl font-semibold mb-6"
            onClick={() => setFilterIcon(false)}
          >
            ✕
          </button>

          <Filter
            selectedBikes={selectedBikes}
            setSelectedBikes={setSelectedBikes}
            selectedRatings={selectedRatings}
            setSelectedRatings={setSelectedRatings}
            price={price}
            setPrice={setPrice}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
          />
        </div>

        <div
          className={`Veichels grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-20
          lg:gap-14 sm:justify-self-center`}
        >
          {currentBikes.length === 0 ? (
            <p className="text-zinc-500 text-xl md:text-3xl font-medium py-10 mx-auto">
              ❌ No Bikes Found
            </p>
          ) : (
            currentBikes.map((bike) => (
              <VehicleCard key={bike.id} bike={bike} />
            ))
          )}
        </div>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-10 gap-3">
        {[...Array(totalPages)].map((_, index) => {
          const pageNum = index + 1;
          return (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === pageNum
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default RecentBikes;
