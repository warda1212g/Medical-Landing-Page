import React from 'react'
import { FaCheck } from "react-icons/fa";
import WorkImage from '../assets/work.png';

const Work = () => {
  return (
    <section className="w-full py-12 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        
        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <img 
            src={WorkImage} 
            alt="Work Section"  
            className="w-full max-w-[480px] h-auto md:h-[270px] rounded-xl object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center">
          {/* Responsive Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Why You Choose Us?
          </h1>

          {/* Bullet Points with simple tick icons */}
          <div className="space-y-3 mb-6">
            {[
              "Our team of experts will work and requirements.",
              "We ensure best practices and professional service.",
              "Affordable and high-quality solutions for clients.",
              "24/7 support to meet customer needs anytime.",
              "Trusted by many satisfied clients worldwide."
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <FaCheck className="text-[#0360D9] mt-1 text-base" />
                <p className="text-gray-600 text-sm">{item}</p>
              </div>
            ))}
          </div>

          {/* Learn More */}
          <div>
            <button className="flex items-center gap-2 text-[#0360D9] font-semibold hover:underline">
              Learn More
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Work
