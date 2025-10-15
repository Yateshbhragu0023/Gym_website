import React from 'react'
import { FaDumbbell, FaHeartbeat, FaUsers, FaTrophy } from "react-icons/fa";

export default function Whyus() {

    const features = [
        {
            icon: <FaDumbbell className="text-4xl text-orange-500" />,
            title: "Modern Equipment",
            desc: "Train with the latest machines and facilities designed for all fitness levels."
        },
        {
            icon: <FaHeartbeat className="text-4xl text-orange-500" />,
            title: "Personalized Training",
            desc: "Get custom workout plans from certified trainers based on your goals."
        },
        {
            icon: <FaUsers className="text-4xl text-orange-500" />,
            title: "Supportive Community",
            desc: "Be part of a motivating community that pushes you towards success."
        },
        {
            icon: <FaTrophy className="text-4xl text-orange-500" />,
            title: "Proven Results",
            desc: "Thousands of members have achieved real transformations with us."
        },
    ];

    return (
        <>
            <section className="bg-[#0f0f0f] py-20 text-white">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h3 className="text-orange-500 uppercase tracking-widest mb-2">
                        Why Choose Us
                    </h3>
                    <h2 className="text-4xl font-bold mb-10">
                        We Help You Achieve Your Fitness Goals
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#1a1a1a] p-8 rounded-2xl hover:bg-orange-600 hover:scale-105 transition-all duration-300"
                            >
                                <div className="flex justify-center mb-4">{item.icon}</div>
                                <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
