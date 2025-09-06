import React from "react";
import doctorImg from "../assets/DocPic.png"; 
import { FaSearch } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="w-full bg-[#E1EEFF] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16 relative">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left space-y-6 z-20">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Find and search your <br />{" "}
            <span className="text-blue-600">favourite</span> doctor
          </h1>

          {/* Curve Underline */}
         {/* Curved Underline */}
          <svg
            className="w-40 h-6 text-[#0360D9] mx-auto md:mx-0"
            viewBox="0 0 200 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 10C50 25 150 -5 198 10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* Search Bar */}
          <div className="flex items-center bg-white rounded-full shadow-md p-2 max-w-lg mx-auto md:mx-0 relative mt-10">
            <select className="px-3 py-2 text-gray-700 bg-transparent focus:outline-none">
              <option>Doctor Name</option>
              <option>Dr. Smith</option>
              <option>Dr. Alex</option>
            </select>
            <select className="px-3 py-2 text-gray-700 bg-transparent focus:outline-none border-l">
              <option>Location</option>
              <option>New York</option>
              <option>London</option>
            </select>
            <button className="bg-blue-600 text-white p-3 rounded-full ml-auto">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1 relative flex justify-end mt-12 md:mt-0">
          {/* Decorative Round Shape */}
          <div className="absolute right-0 bottom-0 w-[480px] h-[480px] bg-blue-100 rounded-full z-10 translate-y-16"></div>

          {/* Doctor Image (above strip) */}
          <img
            src={doctorImg}
            alt="Doctor"
            className="relative w-[420px] md:w-[520px] lg:w-[600px] object-contain z-10 translate-y-6"
          />
        </div>
      </div>

      {/* Blue Strip */}
      <div className="absolute bottom-0 left-0 w-full h-[110px] bg-[#0360D9] flex items-center text-white z-20">
        <div className="max-w-[1200px] w-full px-6 md:px-12 flex gap-16">
          <div>
            <h2 className="text-2xl font-bold">24/7</h2>
            <p className="text-sm">Online Support</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">100+</h2>
            <p className="text-sm">Doctors</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">1M+</h2>
            <p className="text-sm">Active Patients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
