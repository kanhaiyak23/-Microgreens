import aboutImage from "../../assets/About_img/about.svg";
import whyChooseUsImage from "../../assets/About_img/whychoose.svg";
import rectangle1 from "../../assets/About_img/rectangle1.svg";
import rectangle2 from "../../assets/About_img/rectangle2.svg";
import rectangle3 from "../../assets/About_img/rectangle3.svg";
import image1 from "../../assets/About_img/image1.svg";
import image2 from "../../assets/About_img/image2.svg";
import image3 from "../../assets/About_img/image3.svg";
import image4 from "../../assets/About_img/image4.svg";
import leaf from "../../assets/About_img/aboutLeaf.svg";

const About = () => {
    const aboutPoints = [
        {
            id: 1,
            text: "Microgreens are young plants that are harvested between the sprout and baby green stages. These tiny greens are nutrient-dense and offer a range of potential health benefits. Discover how you can cultivate your own microgreens and incorporate them into your meals.",
        },
        {
            id: 2,
            text: "Though small in size, microgreens are packed with essential nutrients, often surpassing the levels found in their fully-grown counterparts. This makes them a valuable addition to a balanced diet.",
        },
    ];

    const features = [
        {
            title: "Freshly Harvested",
            icon: image1,
        },
        {
            title: "100% Organic",
            icon: image2,
        },
        {
            title: "Sustainably Farmed",
            icon: image3,
        },
        {
            title: "Doorstep Delivery",
            icon: image4,
        },
    ];

    return (
        <>
            {/* About Us Section */}
            <section className="py-20 px-6 md:px-24 relative">
                <div className="max-w-[1440px] mx-auto">
                    {/* About Us Heading Image */}
                    <div className="flex justify-center mb-16">
                        <img src={aboutImage} alt="About Us" className="h-30" />
                    </div>

                    {/* Content Grid */}
                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        {/* Left side - Images */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* Rectangle 1 - Full height */}
                            <div className="row-span-2">
                                <img
                                    src={rectangle1}
                                    alt="Microgreens closeup"
                                    className="rounded-3xl w-full h-full object-cover"
                                />
                            </div>

                            {/* Right column with Rectangle 2 and 3 */}
                            <div className="grid grid-rows-2 gap-4">
                                <img
                                    src={rectangle2}
                                    alt="Growing microgreens"
                                    className="rounded-3xl w-full h-full object-cover"
                                />
                                <img
                                    src={rectangle3}
                                    alt="Microgreens cultivation"
                                    className="rounded-3xl w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right side - Content */}
                        <div className="space-y-8">
                            <ul className="list-disc space-y-6 text-[#767676] text-[24px] leading-[36px] tracking-[0] font-[400] pl-6 font-['Plus_Jakarta_Sans']">
                                {aboutPoints.map(point => (
                                    <li key={point.id} className="leading-relaxed">
                                        {point.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <div className="relative max-w-[1440px] mx-auto">
                <div
                    className="absolute"
                    style={{
                        width: "332.004px",
                        height: "320.49px",
                        right: "0",
                        bottom: "-160px",
                        transform: "rotate(-8.08deg)",
                        opacity: "0.70",
                        zIndex: "10",
                    }}
                >
                    <img src={leaf} alt="" className="w-full h-full" aria-hidden="true" />
                </div>
            </div>

            {/* Why Choose Us Section */}
            <section className="bg-[#DEFCE4] py-20">
                <div className="max-w-[1440px] mx-auto px-6 md:px-24">
                    {/* Why Choose Us Heading Image */}
                    <div className="flex justify-center mb-16">
                        <img src={whyChooseUsImage} alt="Why Choose Us" className="h-30" />
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-sm border border-[#D4D2E3]"
                            >
                                <div className="w-32 h-32 rounded-full border-4 border-[#45855C] p-4 mb-6 flex items-center justify-center">
                                    <img
                                        src={feature.icon}
                                        alt={feature.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="text-xl font-medium text-[#45855C]">
                                    {feature.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
