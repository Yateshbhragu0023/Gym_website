import React from 'react'
import { FaDumbbell, FaRunning, FaHeartbeat } from "react-icons/fa";
import trainer1 from "../../assets/IMG/trainer.jpg"

export default function Trainer() {

    const trainers = [
        {
            name: "John Carter",
            role: "Strength Coach",
            image:
                trainer1,
            icon: <FaDumbbell className="text-orange-500 text-2xl" />,
        },
        {
            name: "Emily Johnson",
            role: "Yoga & Flexibility",
            image:
                "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
            icon: <FaRunning className="text-orange-500 text-2xl" />,
        },
        {
            name: "Michael Smith",
            role: "Cardio Expert",
            image:
                "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
            icon: <FaHeartbeat className="text-orange-500 text-2xl" />,
        },
    ];

    return (
        <>
            <section className="bg-[#0f0f0f] text-white py-16 px-6 md:px-16">
                <div className="max-w-7xl mx-auto text-center mb-10">
                    <p className="text-orange-500 uppercase text-sm font-semibold tracking-wide">
                        Our Experts
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">
                        Meet Our <span className="text-orange-500">Trainers</span>
                    </h2>
                    <p className="text-gray-400 mt-3 text-sm md:text-base">
                        Learn from the best in the fitness industry — professionals dedicated
                        to helping you achieve your goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {trainers.map((trainer, index) => (
                        <div
                            key={index}
                            className="bg-[#1a1a1a] rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
                        >
                            <img
                                src={trainer.image}
                                alt={trainer.name}
                                className="w-full h-64 object-cover"
                            />
                            <div className="p-6 text-center">
                                <div className="flex justify-center mb-3">{trainer.icon}</div>
                                <h3 className="text-lg font-semibold">{trainer.name}</h3>
                                <p className="text-orange-500 text-sm font-medium">
                                    {trainer.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
