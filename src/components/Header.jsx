import React from "react";
import Popup from "./Popup";
import { useState } from "react";
import Get from "./Get";

const Header = ({ pop, togglePopup }) => {
  const [Getpop, setget] = useState(false);

  const toggleGet = () => {
    setget(!Getpop);
  };

  return (
    <>
      <div className="flex justify-between items-center sm:px-0">
        <div className="text-xl sm:text-6xl sm:my-12">
          <a
            href="/"
            className="hover:text-blue-600 transition-transform hover:scale-110 text-nowrap font-fera"
          >
            {"<Bhavya />"}
          </a>
        </div>

        {/* buttons */}
        <div className="flex gap-2 sm:gap-8 items-center text-nowrap">
          <div
            onClick={(e) => toggleGet()}
            className="bg-blue-600 text-white p-1 sm:py-2 sm:px-6 rounded-xl font-semibold
                       hover:bg-green-700 hover:scale-105 transition-all duration-300
                       shadow-lg cursor-pointer text-[8px] sm:text-3xl sm:m-14"
          >
            Get In Touch
          </div>

          <button
            className="bg-blue-600 text-white p-1 sm:px-6 sm:py-2 rounded-xl font-semibold
                       hover:bg-red-700 hover:scale-105 transition-all duration-300
                       shadow-lg text-[8px] sm:text-3xl  sm:mr-24"
            onClick={(e) => togglePopup()}
          >
            About Me
          </button>
        </div>
      </div>

      <div>{pop ? <Popup fun={togglePopup} /> : <div></div>}</div>
      <div>{Getpop ? <Get clickFunction={toggleGet} /> : <div></div>}</div>
    </>
  );
};

export default Header;
