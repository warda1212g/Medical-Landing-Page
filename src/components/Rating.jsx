import React from "react";
import { FaStar } from "react-icons/fa";
import Icon1 from "../assets/Ellipse 1.png";
import Icon2 from "../assets/Ellipse 2.png";
import Icon3 from "../assets/Ellipse 3.png";
import Icon4 from "../assets/Ellipse 4.png";
import Icon5 from "../assets/Ellipse 5.png";
import Icon6 from "../assets/Ellipse 6.png";
import Icon7 from "../assets/Ellipse 7.png";

const Rating = () => {
  return (
    <section className="w-full bg-[#E1EEFF] py-10 flex justify-center overflow-hidden">
      <div className="w-full max-w-[1440px] h-auto py-16 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
              What{" "}
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0360D9]">
                Our Member's
              </span>
              <br /> Say About Us
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              We bring together the best medical professionals to care for you
              Lorem ipsum dolor sit amet..
            </p>

            {/* Overlapping Icons + Reviews */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Icons */}
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#FFE5E5] flex items-center justify-center shadow-md">
                  <img src={Icon1} alt="" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#E6F5FC] flex items-center justify-center shadow-md">
                  <img src={Icon2} alt="" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FFF5CC] flex items-center justify-center shadow-md">
                  <img src={Icon3} alt="" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#E8F8E5] flex items-center justify-center shadow-md">
                  <img src={Icon4} alt="" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#F3E8FD] flex items-center justify-center shadow-md">
                  <img src={Icon5} alt="" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#E5EBFF] flex items-center justify-center shadow-md">
                  <img src={Icon6} alt="" />
                </div>
              </div>

              {/* Reviews Text */}
              <p className="text-black font-mono text-base sm:text-lg">
                100+ Reviews
              </p>
            </div>
          </div>

          {/* Right Side - Large Card */}
          <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 border border-black w-full max-w-full md:max-w-[590px] h-auto mx-auto flex flex-col">
            
            {/* Icon + Name + Stars Row */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              {/* Left Icon + Name */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#E6F5FC] flex items-center justify-center shadow-md">
                  <img src={Icon7} alt="" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Jane Cooper</p>
                  <p className="font-sans text-sm text-gray-500">12/4/7</p>
                </div>
              </div>

              {/* Right Stars */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <FaStar key={i} className="text-yellow-400 text-lg" />
                ))}
              </div>
            </div>

            {/* Paragraph */}
            <p className="text-gray-600 text-sm sm:text-base">
              Our healthcare program ensures full access to reliable medical
              support, advanced equipment, and professional consultation
              whenever you need it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rating;
