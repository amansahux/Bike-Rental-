import React from "react";

const DeliveryOption = ({ label, price, description, selected, onSelect, disabled }) => {
  return (
  <div
  onClick={!disabled ? onSelect : undefined}
  className={`
    w-full sm:w-120 md:w-80 lg:w-90 p-4 bg-white rounded-2xl flex flex-col gap-3 border transition-all
    ${selected ? "border-green-600" : "border-zinc-300"}
    ${disabled ? "opacity-50 !cursor-not-allowed pointer-events-none" : "cursor-pointer"}
  `}
>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Radio Circle */}
          <span
            className={`
              w-5 h-5 rounded-full border flex items-center justify-center
              ${selected ? "border-green-600 bg-green-50" : "border-zinc-400 bg-white"}
            `}
          >
            {selected && (
              <span className="w-3 h-3 bg-green-600 flex justify-center items-center rounded-full"></span>
            )}
          </span>

          <p className="text-zinc-950 text-lg font-medium font-[Poppins]">
            {label}
          </p>
        </div>

        <p className="text-green-600 text-base font-normal font-[Poppins]">
          {price}
        </p>
      </div>

      <p className="text-zinc-500 text-base leading-6 font-[Poppins]">
        {description}
      </p>
    </div>
  );
};

export default DeliveryOption;
