
import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#E1EEFF] shadow-md">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between py-6 px-6">
        
        {/* Logo */}
        <div className="text-xl font-bold text-[#2563EB]">
          <span className="text-xl font-bold text-black">E-</span>sheba
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-blue-600">Home</a></li>
          <li><a href="#" className="hover:text-blue-600">About</a></li>
          <li><a href="#" className="hover:text-blue-600">Application</a></li>
          <li><a href="#" className="hover:text-blue-600">History</a></li>
        </ul>

        {/* Buttons */}
        <div className="space-x-3">
          <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-100">
            Log in
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
