import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white pt-5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="text-2xl font-bold">
            Logo
          </div>

          <ul className="hidden md:flex space-x-8 text-gray-600 font-semibold">
            <li className="hover:text-black cursor-pointer">
              <a href="home">Home</a>
            </li>
            <li className="hover:text-black cursor-pointer">
              <a href="courses">Courses</a>
            </li>
            <li className="hover:text-black cursor-pointer">
              <a href="about">About Us</a>
            </li>
          </ul>

          <div className="hidden md:block">
            <button className="bg-black text-white px-6 py-2 rounded-md font-semibold shadow-md hover:bg-gray-800 transition">
              Book A Free Trial
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black text-2xl"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4">
          <ul className="space-y-4 text-gray-600 font-semibold">
            <li>
              <a href="home" className="block hover:text-black">
                Home
              </a>
            </li>
            <li>
              <a href="courses" className="block hover:text-black">
                Courses
              </a>
            </li>
            <li>
              <a href="about" className="block hover:text-black">
                About Us
              </a>
            </li>
          </ul>

          <button className="mt-4 w-full bg-black text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:bg-gray-800 transition">
            Book A Free Trial
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
