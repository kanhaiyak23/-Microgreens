import React from "react";
import subscribeCard from "../../assets/subscribe/card.svg";

const Subscribe = () => {
    return (
        <section className="relative h-[651px] w-full">
            {/* Background image with overlay */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url(${subscribeCard})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-[#032B0D] opacity-70"></div>
            </div>

            {/* Content Container - Centered and overlapping */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4">
                <div className="bg-white rounded-[20px] max-w-[1000px] mx-auto flex flex-col md:flex-row overflow-hidden">
                    {/* Left side - Image */}
                    <div className="w-full md:w-2/5">
                        <img
                            src={subscribeCard}
                            alt="Subscribe"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right side - Form */}
                    <div className="w-full md:w-3/5 flex items-center justify-center py-16 px-8">
                        <div className="max-w-[610px] w-full">
                            {/* Heading */}
                            <h2 className="text-[32px] font-semibold text-center mb-4">
                                "Subscribe "
                            </h2>

                            {/* Description */}
                            <p className="font-['Plus_Jakarta_Sans'] text-[22px] leading-[36px] text-[#767676] font-medium mb-12 text-center">
                                Join our green community and receive exclusive offers and insightful
                                content straight to your inbox!
                            </p>

                            {/* Form */}
                            <div className="max-w-[422px] mx-auto w-full">
                                <div className="space-y-6">
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        className="w-full h-[60px] px-4 rounded-[12px] border border-[#333333] focus:outline-none focus:border-[#04A42A]"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Enter your e-mail"
                                        className="w-full h-[60px] px-4 rounded-[12px] border border-[#333333] focus:outline-none focus:border-[#04A42A]"
                                    />
                                    <div className="flex justify-center">
                                        <button
                                            type="submit"
                                            className="w-[206px] h-[50px] bg-[#04A42A] text-white font-medium rounded-[8px] px-10 py-2.5 hover:bg-[#038922] transition-colors border-b-[3px] border-[#038922]"
                                        >
                                            SUBSCRIBE
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Subscribe;
