import React from "react";

const PageButtons = (props) => {
  return (
    <div className="flex justify-center items-center gap-8 py-6 px-4">

        {/* Previous Button */}
      <button
        disabled={props.index === 1}
        className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform ${
          props.index === 1
            ? "bg-gray-600 text-gray-400 cursor-not-allowed opacity-50"
            : "bg-amber-400 text-black hover:bg-amber-500 active:scale-95 hover:shadow-lg hover:shadow-amber-400/50 hover:scale-105"
        }`}
        onClick={async () => {
          if (props.index > 1) {
            props.setIndex(props.index - 1);
            props.setUserData([]);
          }
        }}
      >
        ← Prev
      </button>

        {/* Page Number */}
      <div className="flex flex-col items-center">
        <span className=" text-lg lg:text-2xl font-bold bg-linear-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
          Page {props.index}
        </span>
        <span className="text-xs text-gray-400 mt-1">Gallery</span>
      </div>

        {/* Next Button */}
      <button
        className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform bg-amber-400 text-black hover:bg-amber-500 active:scale-95 hover:shadow-lg hover:shadow-amber-400/50 hover:scale-105"
        onClick={async () => {
          props.setIndex(props.index + 1);
          props.setUserData([]);
        }}
      >
        Next →
      </button>
    </div>
  );
};

export default PageButtons;
