
import React from "react";
import { FaArrowRight } from "react-icons/fa";

const Newsletter = () => {
  return (
    <section className="w-full flex justify-center items-center py-12 px-4 bg-white">
      {/* Rectangle */}
      <div className="bg-[#0360D9] w-full max-w-[1000px] h-[250px] sm:h-[300px] md:h-[300px] rounded-[20px] flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 text-center">
        
        {/* Heading */}
        <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">
          Subscribe to our newsletter
        </h1>

        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md w-full max-w-[600px]">
          <input
           
            className="flex-1 px-4 sm:px-6 py-3 sm:py-4 outline-none text-gray-700 text-sm sm:text-base"
          />
          <button className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-[#0360D9] rounded-full mr-2">
            <FaArrowRight className="text-white text-base sm:text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
