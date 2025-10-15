import React from 'react'
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import img1 from "../../assets/IMG/img4.jpg"
import img2 from "../../assets/IMG/img5.jpg"

export default function Testemonial() {

    const testimonials = [
        {
            name: "Rohit Sharma",
            role: "Fitness Enthusiast",
            image:
                "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
            text: "Joining this gym changed my life! The trainers are motivating, and the equipment is top-notch.",
            rating: 5,
        },
        {
            name: "Priya Verma",
            role: "Member since 2023",
            image:
                img1,
            text: "Love the energy here! My transformation in just 4 months has been amazing. Highly recommend!",
            rating: 5,
        },
        {
            name: "Aman Singh",
            role: "Athlete",
            image:
                img2,
            text: "The personalized diet and workout plan helped me reach my peak performance. Incredible gym!",
            rating: 4,
        },
    ];

    return (
        <>
            <section className="bg-[#0f0f0f] py-20 text-white" id="testimonials">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h3 className="text-orange-500 uppercase tracking-widest mb-2">
                        Testimonials
                    </h3>
                    <h2 className="text-4xl font-bold mb-10">
                        What Our Members Say
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, index) => (
                            <div
                                key={index}
                                className="bg-[#1a1a1a] p-8 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300"
                            >
                                <FaQuoteLeft className="text-orange-500 text-3xl mb-4 mx-auto" />
                                <p className="text-gray-300 italic mb-6">{t.text}</p>
                                <div className="flex justify-center mb-3">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <FaStar key={i} className="text-orange-500" />
                                    ))}
                                </div>
                                <div className="flex flex-col items-center">
                                    <img
                                        src={t.image}
                                        alt={t.name}
                                        className="w-16 h-16 rounded-full mb-3 object-cover"
                                    />
                                    <h4 className="text-lg font-semibold">{t.name}</h4>
                                    <p className="text-gray-400 text-sm">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
