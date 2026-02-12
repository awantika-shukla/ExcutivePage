import React, { useState } from "react";

const GuidedVideoSection = () => {
  const [open, setOpen] = useState(false);

  const videoSrc = "/Executive_Video_Generation_Demo.mp4";

  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <div
          onClick={() => setOpen(true)}
          className="relative w-full max-w-md mx-auto lg:max-w-none cursor-pointer mt-6 lg:mt-0"
        >
          <img
            src="/Group 1597881808.png"
            alt="Live Class"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-center lg:text-left">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4">
            Why wait to be guided, when <br className="hidden sm:block" />
            you can become the guide?
          </h2>

          <p className="text-gray-600 max-w-md mx-auto lg:mx-0 mb-6 lg:mb-8 text-sm sm:text-base">
            Learn skills that empower you to take charge, think independently,
            and lead with confidence in your field. Our expert-led courses are
            designed to help you grow faster, smarter, and stronger.
          </p>

          <button className="px-6 sm:px-8 py-3 bg-black text-white rounded-lg shadow-lg hover:scale-105 transition">
            Book Now
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="relative w-full max-w-3xl bg-black rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-white text-2xl z-10"
            >
              ✕
            </button>

            <video
              src={videoSrc}
              controls
              autoPlay
              className="w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default GuidedVideoSection;
