import React, { useState } from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaBars, FaTimes, FaShoppingCart, } from "react-icons/fa";

export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "User Registration",
    "Trainings",
    "Trainer",
    "Contact",
  ];


  return (
    <>
      <header className="bg-[#0F0F0F] fixed w-full z-[999] top-0 pt-2 ">
        <div className='w-[90%] mx-auto'>
          {/* --- Top Info Bar --- */}
          <div className="bg-black rounded-sm text-gray-300 text-sm py-2 px-4 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                <FaMapMarkerAlt className="text-orange-500" />
                <span>430 E State St Lóla, Wisconsin</span>
              </div>
              <div className="hidden sm:block text-gray-500">|</div>
              <div className="flex items-center gap-1">
                <FaPhoneAlt className="text-orange-500" />
                <span>00 (85) 584 793</span>
              </div>
              <div className="hidden sm:block text-gray-500">|</div>
              <div className="flex items-center gap-1">
                <FaEnvelope className="text-orange-500" />
                <span>fitnase@site-plugins.com</span>
              </div>
            </div>
          </div>

          {/* --- Main Navbar --- */}
          <nav className="bg-[#151515] rounded-sm text-white mt-2 px-4 md:px-10 py-3 flex items-center justify-between relative">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 w-9 h-9 rounded flex items-center justify-center text-white text-lg font-bold">
                💪
              </div>
              <h1 className="font-extrabold text-xl">
                FIT<span className="text-orange-500">NASE</span>
              </h1>
            </div>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <li
                  key={link}
                  className="hover:text-orange-500 cursor-pointer transition-colors"
                >
                  {link}
                </li>
              ))}
            </ul>

            {/* Right Buttons */}
            <div className="flex items-center gap-5">
              <div className="relative hidden md:block cursor-pointer">
                <FaShoppingCart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  0
                </span>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-medium transition-all">
                Contact Us
              </button>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden text-2xl"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

            {/* --- Mobile Menu --- */}
            {menuOpen && (
              <div className="absolute top-full left-0 w-full bg-[#1c1c1c] text-gray-200 flex flex-col items-center py-4 gap-4 lg:hidden z-50">
                {navLinks.map((link) => (
                  <span
                    key={link}
                    className="hover:text-orange-500 cursor-pointer"
                  >
                    {link}
                  </span>
                ))}
                <div className="flex items-center gap-4">
                  <FaShoppingCart className="text-xl" />
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-medium transition-all">
                    Contact Us
                  </button>
                </div>
              </div>
            )}
          </nav>
        </div>
      </header>
    </>
  )
}
