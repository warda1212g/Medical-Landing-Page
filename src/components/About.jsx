import React from "react";
import CardIcon1 from "../assets/cardicon1.png"; 
import CardIcon2 from "../assets/cardicon2.png"; 
import CardIcon3 from "../assets/cardicon3.png"; 
import CardIcon4 from "../assets/cardicon4.png"; 

const About = () => {
  return (
    <section className="w-full py-12 px-4 sm:px-6 md:px-12 lg:px-20">
      {/* Section Heading */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-left text-2xl sm:text-3xl md:text-3xl font-bold leading-snug mb-8 text-[#2E2E2E]">
          Our Consulting Specialist
        </h1>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto">
        
        {/* Card 1 */}
        <div className="relative bg-white rounded-[20px] w-full h-auto min-h-[230px] flex flex-col items-start pt-14 px-6 border border-black hover:shadow-lg transition">
          {/* Circle Icon */}
          <div className="absolute top-6 left-6 w-12 h-12 bg-[#E6F5FC] rounded-full flex items-center justify-center shadow-md">
            <img src={CardIcon1} alt="icon" className="w-6 h-6" />
          </div>
          {/* Heading */}
          <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-800">
            Covid-19 Test
          </h3>
          {/* Paragraph */}
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            Fast and reliable testing service for Covid-19 Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-[20px] w-full h-auto min-h-[230px] flex flex-col items-start pt-14 px-6 bg-[#0360D9] hover:shadow-lg transition">
          {/* Circle Icon */}
          <div className="absolute top-6 left-6 w-12 h-12 bg-[#E6F5FC] rounded-full flex items-center justify-center shadow-md">
            <img src={CardIcon2} alt="icon" className="w-6 h-6" />
          </div>
          {/* Heading */}
          <h3 className="mt-4 text-base sm:text-lg font-semibold text-white">
            Covid-19 Test
          </h3>
          {/* Paragraph */}
          <p className="mt-2 text-sm sm:text-base text-white">
            Fast and reliable testing service for Covid-19 Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Card 3 */}
        <div className="relative bg-white rounded-[20px] w-full h-auto min-h-[230px] flex flex-col items-start pt-14 px-6 border border-black hover:shadow-lg transition">
          {/* Circle Icon */}
          <div className="absolute top-6 left-6 w-12 h-12 bg-[#E6F5FC] rounded-full flex items-center justify-center shadow-md">
            <img src={CardIcon3} alt="icon" className="w-6 h-6" />
          </div>
          {/* Heading */}
          <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-800">
            Covid-19 Test
          </h3>
          {/* Paragraph */}
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            Fast and reliable testing service for Covid-19 Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        {/* Card 4 */}
        <div className="relative bg-white rounded-[20px] w-full h-auto min-h-[230px] flex flex-col items-start pt-14 px-6 border border-black hover:shadow-lg transition">
          {/* Circle Icon */}
          <div className="absolute top-6 left-6 w-12 h-12 bg-[#E6F5FC] rounded-full flex items-center justify-center shadow-md">
            <img src={CardIcon4} alt="icon" className="w-6 h-6" />
          </div>
          {/* Heading */}
          <h3 className="mt-4 text-base sm:text-lg font-semibold text-gray-800">
            Covid-19 Test
          </h3>
          {/* Paragraph */}
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            Fast and reliable testing service for Covid-19 Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
