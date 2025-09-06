import React from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0360D9] text-white">
      {/* Main Footer Section */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 py-12">
        
        {/* Column 1 */}
        <div>
          <h2 className="text-2xl font-bold mb-4">E-Sheba</h2>
          <p className="text-sm mb-4">
            We provide the best healthcare solutions tailored for your needs.
            Bringing together top medical professionals to ensure quality care
            for every individual.
          </p>
          <p className="text-sm mb-6">
            Our mission is to make healthcare accessible, reliable, and
            affordable for everyone.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-white hover:text-gray-200">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="text-white hover:text-gray-200">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="text-white hover:text-gray-200">
              <FaYoutube size={20} />
            </a>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Useful Links</h2>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Privacy</a></li>
            <li><a href="#" className="hover:underline">Our Mission</a></li>
            <li><a href="#" className="hover:underline">Our Team</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Address</h2>
          <div className="w-full h-40 rounded-lg overflow-hidden shadow-md">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1425!2d67.0011!3d24.8607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z24-L24w!5e0!3m2!1sen!2s!4v1234567890"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div className="w-full border-t border-white/30"></div>

      {/* Bottom Text */}
      <div className="text-center py-4 text-sm">
        @2025 All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
