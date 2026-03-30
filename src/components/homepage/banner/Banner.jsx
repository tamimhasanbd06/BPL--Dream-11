import React from "react";
import bgbImg from "../../../assets/bg-shadow.png";
import bgstImg from "../../../assets/banner-main.png";

const Banner = () => {
  return (
    <div className="relative w-full min-h-[60vh] md:min-h-[70vh] lg:min-h-[80vh]  flex items-center justify-center overflow-hidden rounded-2xl">

      {/* Background Image */}
      <img
        src={bgbImg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">

        {/* Main Image */}
        <img
          src={bgstImg}
          alt="cricket"
          className="w-30 md:w-40 lg:w-50 mb-4"
        />

        {/* Heading */}
        <h1 className="text-white text-xl md:text-3xl lg:text-4xl font-bold max-w-2xl leading-tight mb-3">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-sm md:text-base mb-6">
          Beyond Boundaries Beyond Limits
        </p>

        {/* Button */}
        <button className="px-5 py-2 bg-lime-400 text-black font-semibold rounded-full border border-black shadow-lg hover:scale-105 transition duration-300">
          Claim Free Credit
        </button>
      </div>

    </div>
  );
};

export default Banner;