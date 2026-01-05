import React from "react";

const bikeOptions = ["Standard", "Scooter", "Electric", "MTB"];
const ratingOptions = ["5 Star", "4 Star", "3 Star", "No Ratings"];

const Filter = ({
  selectedBikes,
  setSelectedBikes,
  selectedRatings,
  setSelectedRatings,
  price,
  setPrice,
  availableOnly,
  setAvailableOnly,
}) => {

  const toggleOption = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  return (
    <aside className="bg-white p-6 flex flex-col gap-8 rounded-xl shadow-md">

      {/* ---------------------- BIKE TYPE ---------------------- */}
      <div>
        <h1 className="text-zinc-950 text-lg font-medium font-[Poppins] mb-3">
          Bike Type
        </h1>

        <div className="flex flex-col gap-4">
          {bikeOptions.map((item) => {
            const isChecked = selectedBikes.includes(item);

            return (
              <label
                key={item}
                className="flex items-center gap-3 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  className="hidden"
                  checked={isChecked}
                  onChange={() =>
                    toggleOption(selectedBikes, setSelectedBikes, item)
                  }
                />

                <div
                  className={`w-6 h-6 rounded-[7px] border flex items-center justify-center transition-all
                    ${
                      isChecked
                        ? "bg-black border-black"
                        : "bg-white border-zinc-200"
                    }`}
                >
                  {isChecked && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="text-zinc-950 text-base font-[Poppins]">
                  {item}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* ---------------------- RATINGS ---------------------- */}
      <div>
        <h1 className="text-zinc-950 text-lg font-medium font-[Poppins] mb-3">
          Ratings
        </h1>

        <div className="flex flex-col gap-4">
          {ratingOptions.map((item) => {
            const isChecked = selectedRatings.includes(item);

            return (
              <label
                key={item}
                className="flex items-center gap-3 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  className="hidden"
                  checked={isChecked}
                  onChange={() =>
                    toggleOption(selectedRatings, setSelectedRatings, item)
                  }
                />

                <div
                  className={`w-6 h-6 rounded-[7px] border flex items-center justify-center transition-all
                    ${
                      isChecked
                        ? "bg-black border-black"
                        : "bg-white border-zinc-200"
                    }`}
                >
                  {isChecked && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="text-zinc-950 text-base font-[Poppins]">
                  {item}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* ---------------------- PRICE RANGE ---------------------- */}
      <div>
        <h1 className="text-zinc-950 text-lg font-medium font-[Poppins] mb-3">
          Price Range
        </h1>

        <div className="flex flex-col gap-2">
          <div className="relative w-full">
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded-md">
              ${price}
            </div>

            <input
              type="range"
              min={0}
              max={200}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-black"
            />
          </div>
        </div>
      </div>

      {/* ---------------------- AVAILABLE ONLY ---------------------- */}
      <div>
        <h1 className="text-zinc-950 text-lg font-medium font-[Poppins] mb-3">
          Available Only
        </h1>

        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            className="hidden"
            checked={availableOnly}
            onChange={() => setAvailableOnly(!availableOnly)}
          />

          <div
            className={`w-6 h-6 rounded-[7px] border flex items-center justify-center transition-all
              ${
                availableOnly
                  ? "bg-black border-black"
                  : "bg-white border-zinc-200"
              }`}
          >
            {availableOnly && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={3}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>

          <span className="text-zinc-950 text-base font-[Poppins]">
            Show Only Available Bikes
          </span>
        </label>
      </div>
    </aside>
  );
};

export default Filter;
