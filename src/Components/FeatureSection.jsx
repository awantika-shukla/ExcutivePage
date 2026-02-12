import React from "react";


const features = [
  {
    title: "Scholarship Facility",
    desc: "Eestudiar University we prepare you to launch your.",
    icon: "/SVG.png"
  },
  {
    title: "Learn From Experts",
    desc: "Eestudiar University we prepare you to launch your.",
    icon: "/SVG (1).png"
  },
  {
    title: "Graduation Courses",
    desc: "Eestudiar University we prepare you to launch your.",
    icon: "/Frame.png"
  },
  {
    title: "Certificate Program",
    desc: "Eestudiar University we prepare you to launch your.",
    icon: "/SVG (2).png"
  }
];

const FeatureSection = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 cards">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-black rounded-2xl px-6 py-10 text-center shadow-lg cardBox"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="mx-auto mb-4 w-10 h-10 object-contain"
              />

              <h3 className="text-white font-semibold text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
