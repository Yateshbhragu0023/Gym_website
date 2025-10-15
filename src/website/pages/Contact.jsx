import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <>
      <section className="bg-[#0f0f0f] py-20 text-white" id="contact">
        <div className="max-w-6xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <h3 className="text-orange-500 uppercase tracking-widest mb-2">
              Contact Us
            </h3>
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have any questions or want to join our gym? Reach out to us today and we’ll get back to you as soon as possible.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-lg space-y-6">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-orange-500 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Our Location</h4>
                  <p className="text-gray-400">FitZone Gym, Near City Mall, Dholpur, Rajasthan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-orange-500 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Call Us</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaEnvelope className="text-orange-500 text-2xl mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p className="text-gray-400">support@fitzonegym.com</p>
                </div>
              </div>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28436.795792546457!2d77.87925225848419!3d26.69824400349763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39725b65d85bdfb1%3A0x6df220e4d9d7a0d2!2sDholpur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1696328000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-xl mt-4"
              ></iframe>
            </div>

            {/* Contact Form */}
            <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-lg">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone No.
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your Phone No."
                    className="w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 focus:outline-none focus:border-orange-500"
                  />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    placeholder="Type your message..."
                    rows="4"
                    className="w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 focus:outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
