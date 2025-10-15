import React from 'react'
import { FaCheckCircle } from "react-icons/fa";

export default function Pricing() {

    const plans = [
        {
            name: "Basic Plan",
            price: "₹999 / Month",
            features: [
                "Access to all gym equipment",
                "Locker room & shower access",
                "1 Personal Trainer session",
                "Open 7 days a week"
            ],
            highlight: false,
        },
        {
            name: "Pro Plan",
            price: "₹1,999 / Month",
            features: [
                "All Basic Plan features",
                "Unlimited trainer support",
                "Diet & workout plan",
                "Priority support"
            ],
            highlight: true,
        },
        {
            name: "Premium Plan",
            price: "₹2,999 / Month",
            features: [
                "All Pro Plan features",
                "Custom meal planning",
                "Group training access",
                "Monthly body assessment"
            ],
            highlight: false,
        },
    ];

    return (
        <>
            <section className="bg-[#0f0f0f] py-20 text-white" id="pricing">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h3 className="text-orange-500 uppercase tracking-widest mb-2">
                        Our Memberships
                    </h3>
                    <h2 className="text-4xl font-bold mb-10">Choose Your Plan</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`rounded-2xl p-8 border transition-all duration-300 hover:scale-105 ${plan.highlight
                                        ? "bg-orange-600 border-orange-600 shadow-lg"
                                        : "bg-[#1a1a1a] border-gray-800"
                                    }`}
                            >
                                <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>
                                <p className="text-3xl font-bold mb-6">{plan.price}</p>

                                <ul className="space-y-3 mb-6 text-left">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <FaCheckCircle className="text-orange-400" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.highlight
                                            ? "bg-white text-orange-600 hover:bg-gray-200"
                                            : "bg-orange-600 hover:bg-orange-700"
                                        }`}
                                >
                                    Join Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
