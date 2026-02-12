import React from "react";
import BookCallForm from "./Form";

const Hero = () => {
  return (
    <section className="w-full bg-white px-4 sm:px-6 mt-0 sm:mt-4 min-h-[40vh] flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center w-full">
        
        <div className="relative flex justify-center md:justify-start ">
          <div className="absolute w-95 h-95 sm:w-120 sm:h-122 md:w-100 md:h-100 lg:w-140 lg:h-140  bg-gray-100 rounded-full mt-30"></div>
          <img
            src="Untitled design (1) 1.png"
            alt="hero"
            className="relative z-10 w-110 sm:w-100 md:w-90 lg:w-120 md:mt-4 object-contain"
          />
        </div>

        <div className="flex justify-center md:justify-end items-start mt-6 md:mt-0">
          <BookCallForm />
        </div>

      </div>
    </section>
  );
};

export default Hero;
