import React from 'react'
import img1 from "../../assets/IMG/img4.jpg"
import img2 from "../../assets/IMG/img5.jpg"
import img3 from "../../assets/IMG/img6.jpg"

export default function Portfolio() {

  const programs = [
    {
      title: "CARDIO STRENGTH",
      image:
        img1,
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
    {
      title: "WEIGHT LIFTING",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
    {
      title: "BODY BALANCE",
      image:
        "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
    {
      title: "MUSCLE STRETCHING",
      image:
        img2,
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
    {
      title: "BASIC YOGA",
      image:
        img3,
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
    {
      title: "BEGINNER PILATES",
      image:
        "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
      desc: "It is a long established fact that a reader will be distracted by the readable content looking at its layout.",
    },
  ];

  return (
    <>
      <section className="bg-[#0f0f0f] text-white py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center mb-10">
          <p className="text-orange-500 uppercase text-sm font-semibold tracking-wide">
            Our Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Training <span className="text-orange-500">Programs</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {programs.map((item, i) => (
            <div
              key={i}
              className="bg-[#1a1a1a] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
