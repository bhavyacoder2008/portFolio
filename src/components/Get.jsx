import React from "react";
import Copy from "./Copy";

const Get = ({ clickFunction }) => {
  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center backdrop-blur-sm p-4"
      onClick={clickFunction}
    >
      <div
        className="w-full max-w-[600px] bg-[#212121] rounded-2xl shadow-2xl p-6 sm:p-10 transition-all duration-300 ease-out scale-95 opacity-0 animate-popup"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-[1fr_auto] items-start">
          <h1 className="text-xl sm:text-4xl md:text-5xl font-semibold text-blue-800 text-center">
            Hello Buddy 👋
          </h1>

          <div
            className="text-xl sm:text-2xl font-bold text-white hover:scale-150 transition-transform duration-200 cursor-pointer hover:text-red-600"
            onClick={clickFunction}
          >
            &times;
          </div>
        </div>

        <p className="text-sm sm:text-xl md:text-2xl mt-6 sm:mt-8 text-[#f2f2f2] text-center">
          Wanna Get in Touch ?
        </p>

        <div className="mt-6 flex justify-center">
          <Copy />
        </div>
      </div>
    </div>
  );
};

export default Get;
