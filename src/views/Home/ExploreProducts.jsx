import React from "react";
import productsHeading from "../../assets/Products/products.svg";
import plant1 from "../../assets/Products/plant1.svg";
import plant2 from "../../assets/Products/plant2.svg";
import plant3 from "../../assets/Products/plant3.svg";
import plant4 from "../../assets/Products/plant4.svg";
import plant5 from "../../assets/Products/plant5.svg";
import plant6 from "../../assets/Products/plant6.svg";

const Products = () => {
    const products = [
        {
            id: 1,
            name: "Wheatgrass Microgreens",
            image: plant1,
            description:
                "Wheatgrass is rich in magnesium and chlorophyll, which help reduce stress & promote relaxation.",
        },
        {
            id: 2,
            name: "Sunflower Microgreens",
            image: plant2,
            description:
                "High in protein, healthy fats & essential vitamins like B-complex for sustained energy.",
        },
        {
            id: 3,
            name: "Broccoli Microgreens",
            image: plant3,
            description: "Packed with sulforaphane & Vit C to boost the immune system.",
        },
        {
            id: 4,
            name: "Radish Microgreens",
            image: plant4,
            description: "High in fiber & supports gut health while reducing bloating",
        },
        {
            id: 5,
            name: "Cilantro Microgreens",
            image: plant5,
            description: "Removes heavy metal & toxins from the body, supporting liver health.",
        },
        {
            id: 6,
            name: "Fenugreek Microgreens",
            image: plant6,
            description: "Fenugreek helps regulate blood sugar levels & supports metabolic health",
        },
    ];

    const features = [
        {
            title: "Product Range",
            description: "Broccoli, Sunflower, Radish, Pea shoots, and more.",
        },
        {
            title: "Packaging Options",
            description: "Eco-friendly packs for home or bulk orders",
        },
        {
            title: "Customization",
            description: "Tailored subscriptions for regular delivery.",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            {/* Heading */}
            <div className="flex justify-center mb-12">
                <img src={productsHeading} alt="Browse Our Products" className="h-30" />
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="bg-[#F2FFF5] rounded-xl p-6 text-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
                    >
                        <h3 className="font-semibold text-lg text-green-800 mb-2">
                            {feature.title}
                        </h3>
                        <p className="text-gray-600">{feature.description}</p>
                    </div>
                ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map(product => (
                    <div
                        key={product.id}
                        className="rounded-3xl p-4 bg-white shadow-sm border border-[#D4D2E3]"
                    >
                        <div className="rounded-2xl overflow-hidden border border-[#D4D2E3] mb-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-[280px] object-cover"
                            />
                        </div>
                        <div className="px-4 pb-4">
                            <h3 className="font-semibold text-2xl text-gray-800 mb-3">
                                {product.name}
                            </h3>
                            <p className="text-gray-600 text-lg">{product.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Explore All Button */}
            <div className="flex justify-center mt-12">
                <button className="bg-[#04A42A] text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors">
                    Explore All
                </button>
            </div>
        </div>
    );
};

export default Products;
