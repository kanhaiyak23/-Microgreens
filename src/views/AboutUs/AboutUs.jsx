import React from "react";
import greenLeaves from "../../assets/AboutUs/greens.svg";
import Leaves from "../../assets/AboutUs/leave.svg";
import Organic from "../../assets/AboutUs/organic.svg";
import HeroSectionAboutUs from "../../assets/hero1.webp";
import HeroSection from "../herosection/herosection";
const About = () => {
    const features = [
        {
            icon: "🌱",
            imageUrl: Organic,
            title: "Soil-Grown",
            description:
                "Our microgreens are nurtured in nutrient-rich soil, preserving their natural flavors and maximizing their nutritional value -not hydroponically grown.",
        },
        {
            icon: "🌿",
            imageUrl: Organic,
            title: "Safe and Pesticide-Free",
            description:
                "Our microgreens are grown without harmful chemicals, protecting you from the long-term health risks associated with pesticide exposure.",
        },
        {
            icon: "🥗",
            imageUrl: Organic,
            title: "Superior Nutrition",
            description:
                "These young, vibrant greens pack a higher nutritional value than mature vegetables, making them a natural superfood for your diet.",
        },
        {
            icon: "♻️",
            imageUrl: Organic,
            title: "Sustainability at Heart",
            description:
                "We follow eco-friendly farming practices, growing our greens in organic compost to preserve the health of our soil and the planet.",
        },
        {
            icon: "🏡",
            imageUrl: Organic,
            title: "Fresh and Local",
            description:
                "Delivered straight from our farm to your plate, our microgreens retain their peak freshness, flavor, and nutrients.",
        },
        {
            icon: "🌍",
            imageUrl: Organic,
            title: "A Healthier Tomorrow",
            description:
                "By choosing our microgreens, you contribute to a future of safer food systems and healthier communities.",
        },
    ];
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="  w-full ">
                <HeroSection title="About Us" image={HeroSectionAboutUs} />
            </div>

            {/* Who We Are Section */}
            <div className="main-content-container     py-8">
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
                    Who We Are
                </h2>

                {/* Content Section */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 items-stretch">
                    {/* Image Section */}
                    <div className="w-full md:w-1/3   ">
                        <img
                            src={Leaves}
                            alt="Fresh vegetables"
                            className="rounded-3xl w-full h-48 md:h-full      "
                            style={{ objectFit: "cover" }}
                        />
                    </div>

                    {/* Text Section */}
                    <div className="w-full md:w-2/3 space-y-4 md:space-y-6">
                        <li className="text-base sm:text-lg md:text-xl 2xl:text-2xl text-[#767676]">
                            At Healthy Harvest, we are a team of passionate individuals dedicated to
                            promoting health and wellness through clean, nutritious food. Our
                            journey began with a concern for the declining quality of vegetables in
                            today’s market. While vegetables are a vital part of daily
                            nutrition—rich in antioxidants, vitamins, minerals, fiber, and
                            water—they are increasingly being contaminated by harmful pesticides.
                            These pesticides, when consumed over time, pose serious health risks,
                            including cardiovascular diseases, cancers, diabetes, and more.
                        </li>
                        <li className="text-base sm:text-lg md:text-xl 2xl:text-2xl text-[#767676]">
                            According to global health organizations, millions suffer annually from
                            pesticide poisoning, with oral exposure being the most significant risk,
                            particularly in developing countries. We recognized the urgent need for
                            a safer, healthier alternative, which led us to grow microgreens using
                            sustainable, pesticide-free methods. By nurturing these nutrient-dense
                            greens in organic soil with high-quality seeds, we ensure that you can
                            enjoy the full benefits of vegetables without compromising your health.
                        </li>
                    </div>
                </div>
            </div>

            {/* Our Vision Section */}
            <div className="main-content-container mx-auto   py-12 md:py-16  ">
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
                    Our Vision
                </h2>

                {/* Content Section */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-24 md:content-start items-stretch lg:gap-12">
                    {/* Image Section */}
                    <div className="w-full md:w-1/3 flex">
                        <img
                            src={greenLeaves}
                            alt="Sustainable farming"
                            className="rounded-2xl w-full h-48  md:h-52 xl:h-60 object-cover"
                        />
                    </div>

                    {/* Text Section */}
                    <div className="w-full md:w-2/3 flex content-start flex-1 items-center">
                        <p className="text-base font-normal sm:text-lg md:text-xl xl:text-xl 2xl:text-2xl text-gray-600">
                            We aim to transform how people think about food by providing access to
                            clean, safe, and nutrient-rich options. At Healthy Harvest, we envision
                            a world where every individual can enjoy the natural benefits of
                            vegetables without the fear of pesticide contamination. Our mission is
                            to inspire a shift towards healthier lifestyles and more sustainable
                            farming practices, ensuring the well-being of both people and the
                            planet.
                        </p>
                    </div>
                </div>
            </div>

            {/* Why Choose us */}
            <div className=" main-content-container mx-auto   py-8 sm:py-12">
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 sm:mb-8">
                    Why Choose Us
                </h2>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-[#F5F5F5] rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border md:w-[91%]"
                        >
                            <div className="flex flex-col items-center text-center h-full">
                                {/* Image */}
                                <div className="w-40 h-36 sm:w-48 sm:h-44 mb-4">
                                    <img
                                        src={feature.imageUrl}
                                        alt={feature.title}
                                        className="w-full h-full object-cover rounded-md"
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl sm:text-3xl  font-semibold mb-3 text-black">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
