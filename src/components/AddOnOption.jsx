import React from "react";

const AddOnOption = ({ label, price, selected, onToggle }) => {
  return (
    <div
      onClick={onToggle}
      className={`
        w-full sm:w-120 md:w-165 lg:w-190 px-4 py-3 rounded-xl cursor-pointer
        flex justify-between items-center
        border transition-all
        ${selected ? "border-green-600" : "border-zinc-200"}
      `}
    >
      {/* Left: Circle + Text */}
      <div className="flex items-center gap-3">
        <span
          className={`
            w-5 h-5 rounded-full border flex items-center justify-center
            ${selected ? "border-green-600" : "border-zinc-400"}
          `}
        >
          {selected && (
            <span className="w-3 h-3 bg-green-600 rounded-full flex justify-center items-center"></span>
          )}
        </span>

        <p className="text-zinc-900 text-base font-medium font-[Poppins]">
          {label}
        </p>
      </div>

      {/* Price */}
      <p className="text-green-600 text-sm font-medium font-[Poppins]">
        {price}
      </p>
    </div>
  );
};

export default AddOnOption;
