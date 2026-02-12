import React from "react";
import { MapPin } from 'lucide-react';

const TeamSection = () => {
  return (
    <div className="bg-black py-20 flex justify-center ">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-10 px-12 ">

       
        <div className="group relative rounded-xl p-6 bg-[#0d0d0d] 
                transition-all duration-300
                hover:bg-[#1a1a1a] ">

          <div className="flex justify-center mb-6">
            <img
              src="Profile Pic.png"
              alt="Samad Shoeb"
              className="w-60 h-50 rounded-lg grayscale"
            />
          </div>

          <div className="text-center">
            <h3 className="text-[#ffffff] text-xl font-poppins font-semibold">
              Samad Shoeb
            </h3>
            <p className="text-gray-500  text-sm " style={{ color: "#676767" }}>
              Chief Executive Officer
            </p>
            <div className="flex items-center justify-center  gap-1 text-gray-500 font-sans  text-sm mt-2" style={{ color: "#676767" }}>
               <MapPin size={14} />Lucknow
            </div>
          </div>
        </div>

        
        <div className="group relative rounded-xl p-6 bg-[#0d0d0d]
          transition-all duration-300
                hover:bg-[#1a1a1a]">
          <div className="flex justify-center mb-6">
            <img
              src="Profile Pic.png"
              alt="Samad Shoeb"
              className="w-60 h-50   rounded-lg grayscale"
            />
          </div>

          <div className="text-center">
            <h3 className="text-[#ffffff] text-xl font-poppins font-semibold">
              Samad Shoeb
            </h3>
            <p className="text-gray-500  text-sm " style={{ color: "#676767" }}>
              Chief Executive Officer
            </p>
             <div className="flex items-center justify-center  gap-1 text-gray-500 font-sans  text-sm mt-2" style={{ color: "#676767" }}>
               <MapPin size={14} />Lucknow
            </div>
          </div>
        </div>

        
        <div className="group relative rounded-xl p-6 bg-[#0d0d0d]
         transition-all duration-300
                hover:bg-[#1a1a1a]">
          <div className="flex justify-center mb-6">
            <img
              src="Profile Pic.png"
              alt="Samad Shoeb"
              className="w-60 h-50   rounded-lg grayscale"
            />
          </div>

          <div className="text-center">
            <h3 className="text-[#ffffff] text-xl font-poppins  font-semibold">
              Samad Shoeb
            </h3>
            <p className="text-gray-500 text-sm " style={{ color: "#676767" }}>
              Chief Executive Officer
            </p>
            <div className="flex items-center justify-center  gap-1  font-sans  text-sm mt-2" style={{ color: "#676767" }}>
               <MapPin size={14} />Lucknow
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TeamSection;