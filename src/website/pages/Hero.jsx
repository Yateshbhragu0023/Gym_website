import React from 'react'
import bg1 from "../../assets/IMG/img1.jpg"
import img1 from "../../assets/IMG/img2.jpg"


export default function Hero() {

    const bg = {
        backgroundImage: `url(${bg1})`,  // ✅ correct
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover" // optional, makes it fill
    }

    return (
        <div style={bg} className='mt-28'>
            <div className=' bg-[#0e0e0e]/60 py-20 px-20'>
                <section className="  text-white w-full flex flex-col lg:flex-row items-center justify-between  py-12">
                    {/* Left Content */}
                    <div className="lg:w-1/2 w-full flex flex-col items-start space-y-5">
                        <h4 className="text-orange-500 font-bold tracking-widest text-3xl">
                            SINCE - 1998
                        </h4>

                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                            MAKE YOUR <br />
                            <span className="text-white">BODY SHAPE</span>
                        </h1>

                        <p className="text-gray-400 max-w-md">
                            It is a long established fact that a reader will be distracted by the
                            readable content of a page when looking at its layout.
                        </p>

                        <button className="bg-orange-500 hover:bg-orange-600 transition-all text-white px-6 py-3 rounded-full font-semibold">
                            Read More
                        </button>
                    </div>

                    {/* Right Image Section */}
                    <div className="lg:w-1/2 w-full  mt-10 lg:mt-0 relative">
                        {/* Orange angled stripe */}
                        <div className="absolute text-white top-0 right-0 w-3 bg-orange-500 h-full transform rotate-6 translate-x-3 hidden md:block">

                        </div>
                    </div>
                </section>
            </div>

        </div>
    )
}
