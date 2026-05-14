import React from "react";

const Projects = ({ image, link, description }) => {
  return (
    <div
      className="border-red-400 border-4 p-1 transition-all duration-600 rounded-xl shadow-lg shadow-black/40 cursor-pointer"
      onClick={() => window.open(link, "_blank")}
    >
      <div>
        <img src={image} alt="" />
      </div>
      <h1 className="text-center md:text-5xl text-lg md:m-3 text-[#efefef] font-lora font-bold underline">
        {description.name}
      </h1>
      <p className="text-center md:text-2xl text-xs md:m-3 text-[#f0d0d0]">
        {description.tech}
      </p>
      <p className="text-center md:text-2xl text-xs md:m-3">
        {description.desc}
      </p>
    </div>
  );
};

export default Projects;
