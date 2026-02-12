import React from "react";

const plans = [
  {
    label: "PLATINUM",
    ribbonColor: "bg-gray-400",
  },
  {
    label: "GOLD",
    ribbonColor: "bg-yellow-500",
  },
  {
    label: "DIAMOND",
    ribbonColor: "bg-gray-300",
  },
];

export default function Courses() {
  return (
    <section className="bg-black text-white py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Explore our best courses
        </h2>

        <p className="text-gray-400 mt-4 text-sm sm:text-base max-w-2xl mx-auto">
          Find the right professional course to elevate your career, sharpen your expertise,
          and lead with confidence in any room.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-14">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="relative bg-white text-black rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 p-6 sm:p-8"
            >
              <div className="absolute top-0 left-0 w-24 h-24 overflow-hidden">
                <div
                  className={`absolute -rotate-45 ${plan.ribbonColor} text-white text-[10px] sm:text-xs font-semibold tracking-widest text-center w-32 py-1 top-5 -left-8 shadow-md`}
                >
                  {plan.label}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mt-12 text-left">
                Elite executive mastery
              </h3>

              <ul className="space-y-2 text-gray-600 mt-6 mb-8 text-sm sm:text-base text-left">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2"></span>
                  Speak confidently
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2"></span>
                  Structured, impactful presentations
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2"></span>
                  Strong leadership presence
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2"></span>
                  Advance persuasion
                </li>
              </ul>

              <div className="flex flex-wrap gap-3">
                <span className="bg-black text-white text-xs sm:text-sm px-3 py-2 rounded-md">
                  9 months
                </span>
                <span className="bg-black text-white text-xs sm:text-sm px-3 py-2 rounded-md">
                  100 Sessions
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
