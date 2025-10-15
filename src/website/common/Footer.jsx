import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#0a0a0a] text-gray-300 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Fit<span className="text-orange-500">Zone</span>
            </h3>
            <p className="text-gray-400 mb-4">
              Push your limits and achieve your fitness goals with expert trainers and top-class facilities.
            </p>

            <div className="flex space-x-4 mt-4">
              <a href="#" className="p-2 rounded-full bg-orange-600 hover:bg-orange-700 transition">
                <FaFacebookF />
              </a>
              <a href="#" className="p-2 rounded-full bg-orange-600 hover:bg-orange-700 transition">
                <FaInstagram />
              </a>
              <a href="#" className="p-2 rounded-full bg-orange-600 hover:bg-orange-700 transition">
                <FaTwitter />
              </a>
              <a href="#" className="p-2 rounded-full bg-orange-600 hover:bg-orange-700 transition">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#programs" className="hover:text-orange-500 transition">Programs</a></li>
              <li><a href="#pricing" className="hover:text-orange-500 transition">Membership</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition">Contact</a></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Policies</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-orange-500 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Refund Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Disclaimer</a></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li><span className="text-orange-500 font-medium">Address:</span> Near City Mall, Dholpur, Rajasthan</li>
              <li><span className="text-orange-500 font-medium">Phone:</span> +91 98765 43210</li>
              <li><span className="text-orange-500 font-medium">Email:</span> support@fitzonegym.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} FitZone Gym. All Rights Reserved.
          <br />
          Designed with ❤️ by <span className="text-orange-500 font-medium">Yatesh Bhragu</span>.
        </div>
      </footer>
    </>
  )
}
