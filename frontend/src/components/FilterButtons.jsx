import React from "react";

function FilterButtons({ filter, setFilter }) {
  const filters = ["all", "completed", "pending"];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-5 py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 ease-in-out shadow-sm
            ${
              filter === f
                ? "bg-blue-500 text-white shadow-md ring-2 ring-blue-400 scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900"
            }`}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
