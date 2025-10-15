import React from 'react'
import { FaDumbbell, FaRunning, FaAppleAlt, FaShieldAlt } from "react-icons/fa";
import image from "../../assets/IMG/img3.jpg"


export default function About() {

  const features = [
    {
      icon: <FaRunning className="text-orange-500 text-3xl" />,
      title: "PROGRESSION",
      desc: "We help you make consistent progress with structured training plans and expert guidance.",
    },
    {
      icon: <FaDumbbell className="text-orange-500 text-3xl" />,
      title: "WORKOUT",
      desc: "High-quality workout sessions designed to build strength, endurance, and confidence.",
    },
    {
      icon: <FaAppleAlt className="text-orange-500 text-3xl" />,
      title: "NUTRITION",
      desc: "Personalized nutrition advice to help you achieve your fitness goals faster and smarter.",
    },
    {
      icon: <FaShieldAlt className="text-orange-500 text-3xl" />,
      title: "SELF DEFENCE",
      desc: "Learn essential self-defence techniques that keep you safe and improve confidence.",
    },
  ];

  return (
    <>
      <section className="bg-[#0f0f0f] text-white py-16 px-6 md:px-16">
        <div className="max-w-[85%] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Image Section */}
          <div className="relative flex-shrink-0 w-full lg:w-1/2 flex justify-center">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-[20px] border-orange-500 rounded-full opacity-80 hidden md:block"></div>
            <div className="relative z-10 w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full overflow-hidden shadow-xl">
              <img
                src={image}
                alt="Why Choose Us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Text Section */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div>
              <p className="text-orange-500 uppercase text-sm tracking-wide font-semibold">
                Our Best Features
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">
                Why Choose <span className="text-orange-500">Us?</span>
              </h2>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              {features.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#1a1a1a] p-6 rounded-xl hover:bg-[#222] transition"
                >
                  <div className="mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
