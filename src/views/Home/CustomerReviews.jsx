import React from "react";
import reviewHeading from "../../assets/reviews/review.svg";
import customer1 from "../../assets/reviews/customer1.svg";
import customer2 from "../../assets/reviews/customer2.svg";
import customer3 from "../../assets/reviews/customer3.svg";
import { ReactComponent as StarIcon } from "../../assets/reviews/star.svg";
import { ReactComponent as VectorIcon } from "../../assets/reviews/Vector.svg";

const CustomerReviews = () => {
    const reviews = [
        {
            id: 1,
            name: "Komal Pawar",
            image: customer1,
            review: "These sunflower microgreens are a game-changer! The combination of protein, healthy fats, and B-complex vitamins keeps me energized throughout the day. They're delicious, too, making it easy to incorporate into my meals.",
        },
        {
            id: 2,
            name: "Yogesh Kale",
            image: customer2,
            review: "I've been consuming wheatgrass microgreens regularly, and they truly help me feel more relaxed and less stressed. The magnesium and chlorophyll make a noticeable difference in my mood and energy levels.",
        },
        {
            id: 3,
            name: "Sayali Deshmukh",
            image: customer3,
            review: "I love cilantro microgreens! They're so fresh and flavorful. Knowing they're packed with sulforaphane and Vitamin C to boost my immune system makes them even better. They're now a staple in my diet!",
        },
    ];

    // Function to render 5 stars
    const renderStars = () => {
        return (
            <div className="flex gap-1">
                {[...Array(5)].map((_, index) => (
                    <StarIcon key={index} className="w-6 h-6 text-[#FFCE31]" />
                ))}
            </div>
        );
    };

    return (
        <div className="container mx-auto px-4 py-16">
            {/* Heading */}
            <div className="flex justify-center mb-16">
                <img src={reviewHeading} alt="Customer Reviews" className="h-30" />
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map(review => (
                    <div
                        key={review.id}
                        className="bg-white rounded-[32px] p-8 border-2 border-[#04A42A] relative min-h-[500px] flex flex-col"
                    >
                        {/* Customer Image */}
                        <div className="flex flex-col items-center mb-6">
                            <img
                                src={review.image}
                                alt={review.name}
                                className="w-24 h-24 rounded-full mb-4"
                            />
                            <h3 className="font-semibold text-2xl text-gray-800">{review.name}</h3>
                        </div>

                        {/* Review Text */}
                        <p className="text-[#767676] font-['Plus_Jakarta_Sans'] font-normal text-[22px] leading-[36px] tracking-[0] text-center mb-8 flex-grow">
                            "{review.review}"
                        </p>

                        {/* Bottom Section with Stars and Vector */}
                        <div className="flex justify-between items-center">
                            {renderStars()}
                            <VectorIcon className="w-8 h-8 text-[#04A42A]" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerReviews;
