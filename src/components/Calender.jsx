import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect } from "react";

const Calendar = ({ setStartDate, setEndDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [range, setRange] = useState({ start: null, end: null });

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const selectDate = (year, month, day) => {
    const selected = new Date(year, month, day);

    // FIRST SELECTION → START DATE
    if (!range.start || (range.start && range.end)) {
      setRange({ start: selected, end: null });
      setStartDate(formatDate(selected));
    } 
    // SECOND SELECTION → END DATE
    else {
      if (selected < range.start) {
        // If user selects before start, swap them
        setRange({ start: selected, end: range.start });
        setStartDate(formatDate(selected));
        setEndDate(formatDate(range.start));
      } else {
        setRange({ start: range.start, end: selected });
        setEndDate(formatDate(selected));
      }
    }
  };

  const formatDate = (date) => {
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${y}-${m}-${d}`;
  };

  const isInRange = (year, month, day) => {
    if (!range.start || !range.end) return false;
    const d = new Date(year, month, day);
    return d >= range.start && d <= range.end;
  };

  const isStart = (year, month, day) => {
    return range.start?.toDateString() === new Date(year, month, day).toDateString();
  };

  const isEnd = (year, month, day) => {
    return range.end?.toDateString() === new Date(year, month, day).toDateString();
  };

const renderDays = () => {
  let year = currentDate.getFullYear();
  let month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 30);

  let days = [];

  // Blank cells before start
  for (let i = 0; i < firstDayIndex; i++) days.push(<div key={"e" + i}></div>);

  // Render days
  for (let day = 1; day <= lastDate; day++) {
    const thisDate = new Date(year, month, day);

    const isDisabled =
     thisDate.toDateString() === today.toDateString() ||
      thisDate < new Date(today.setHours(0,0,0,0)) || thisDate > maxDate;

    const highlight =
      !isDisabled && isStart(year, month, day)
        ? "bg-black text-white rounded"
        : !isDisabled && isEnd(year, month, day)
        ? "bg-black text-white rounded"
        : !isDisabled && isInRange(year, month, day)
        ? "bg-black text-white rounded"
        : "hover:bg-gray-100";

    days.push(
      <div
        key={day}
        onClick={() => !isDisabled && selectDate(year, month, day)}
        className={`p-2 text-center cursor-pointer  text-base font-normal font-[Poppins] leading-6
          ${highlight}
          ${isDisabled ? "opacity-30 cursor-not-allowed" : ""}
        `}
      >
        {day}
      </div>
    );
  }

  return days;
};


  return (
    <div className=" w-full sm:w-[480px] md:w-[670px] lg:w-[765px] mx-auto bg-white p-5 rounded-2xl outline-1 outline-offset-[-0.50px] outline-zinc-200 select-none">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
          className="text-2xl"
        >
          <ChevronLeft />
        </button>

        <h2 className="text-zinc-950 text-lg font-medium">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>

        <button
          onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
          className="text-2xl"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center text-sm text-zinc-900 mb-2">
        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div>
        <div>Thu</div><div>Fri</div><div>Sat</div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 gap-2">{renderDays()}</div>
    </div>
  );
};

export default Calendar;
