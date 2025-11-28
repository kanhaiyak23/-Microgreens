import React from "react";
import styled from "styled-components";
import { ReactComponent as GroupIcon } from "../../assets/Home_img/group.svg";
import { ReactComponent as TruckIcon } from "../../assets/Home_img/delivery.svg";
import { ReactComponent as LeafSVG } from "../../assets/Home_img/leaf.svg";
import { ReactComponent as HoursIcon } from "../../assets/Home_img/24Hours.svg";
import { ReactComponent as ShieldIcon } from "../../assets/Home_img/shield.svg";
import { ReactComponent as EllipseSVG } from "../../assets/Home_img/ellipse.svg";
import { ReactComponent as RectangleSVG } from "../../assets/Home_img/rectangle.svg";
import { ReactComponent as SaladSVG } from "../../assets/Home_img/salad.svg";
const MicrogreensSection = styled.section`
    display: flex;
    flex-direction: column;
    padding: 4rem 6rem;
    position: relative;
    overflow: hidden;
    x3 @media (max-width: 768px) {
        padding: 2rem;
    }
`;
const StyledLeaf = styled(LeafSVG)`
    position: absolute;
    left: 40px; /* Adjusted for better positioning */
    bottom: 160px; /* Moved up */
    width: 120px; /* Increased size */
    height: auto;
    z-index: 2;

    @media (max-width: 768px) {
        left: 20px;
        bottom: 140px; /* Adjusted for smaller screens */
        width: 90px;
    }
`;

const MainContent = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 3rem;

    @media (max-width: 768px) {
        flex-direction: column;
        text-align: center;
    }
`;

const ContentContainer = styled.div`
    flex: 1;
    z-index: 2;
`;

const Title = styled.h1`
    font-size: 3.5rem;
    font-weight: bold;
    color: #333;
    margin-bottom: 1.5rem;
    line-height: 1.2;

    @media (max-width: 768px) {
        font-size: 2.5rem;
    }
`;

const Subtitle = styled.p`
    font-size: 1.8rem;
    color: #666;
    margin-bottom: 2rem;
    line-height: 1.5;

    @media (max-width: 768px) {
        font-size: 1.4rem;
    }
`;
const ShopButton = styled.button`
    background-color: #4caf50;
    color: white;
    padding: 1rem 2.5rem;
    border: none;
    border-radius: 30px;
    font-size: 1.2rem;
    cursor: pointer;
    transition: background-color 0.3s;

    &:hover {
        background-color: #45a049;
    }
`;
const ImageSection = styled.div`
    flex: 1;
    position: relative;
    height: 500px;

    @media (max-width: 768px) {
        height: 300px;
        width: 100%;
        margin-top: 2rem;
    }
`;

const BackgroundRectangle = styled(RectangleSVG)`
    position: absolute;
    top: -100px;
    right: -115px;
    width: calc(100% + 2px);
    height: 150%;
    z-index: 1;
`;

const CircleContainer = styled.div`
    position: relative;
    width: 500px;
    height: 500px;
    margin: 0 auto;

    @media (max-width: 768px) {
        width: 350px;
        height: 350px;
    }
`;
const StyledEllipse = styled(EllipseSVG)`
    position: absolute;
    width: 110%;
    height: 110%;
    top: 5%;
    left: 5%;
    opacity: 0.8;
`;

const StyledSalad = styled(SaladSVG)`
    position: absolute;
    width: 90%;
    height: 90%;
    padding: 10px;
    top: 15%;
    left: 15%;
    z-index: 3; /* Highest z-index so it's on top */
`;

const FeaturesContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    padding: 2rem;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    margin-top: 2rem;
    z-index: 3;

    @media (max-width: 968px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 480px) {
        grid-template-columns: 1fr;
    }
`;

const FeatureItem = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;

    svg {
        width: 40px;
        height: 40px;
        color: #4caf50;
    }

    div {
        p {
            font-weight: 600;
            margin: 0;
            font-size: 1.1rem;
        }

        span {
            color: #666;
            font-size: 0.9rem;
        }
    }
`;

const Main = () => {
    return (
        <MicrogreensSection>
            <MainContent>
                <ContentContainer>
                    <Title>
                        MICROGREENS:
                        <br />
                        NUTRIENT-PACKED
                        <br />
                        SUPERFOODS
                    </Title>
                    <Subtitle>
                        Fresh, Nutritious, and
                        <br />
                        Pesticide-Free
                        <br />
                        Microgreens
                    </Subtitle>
                    <ShopButton>Shop Now</ShopButton>
                    <StyledLeaf />
                </ContentContainer>

                <ImageSection>
                    <BackgroundRectangle />
                    <CircleContainer>
                        <StyledEllipse />
                        <StyledSalad />
                    </CircleContainer>
                </ImageSection>
            </MainContent>

            <FeaturesContainer>
                <FeatureItem>
                    <GroupIcon />
                    <div>
                        <p>Discount</p>
                        <span>Every week new sales</span>
                    </div>
                </FeatureItem>
                <FeatureItem>
                    <TruckIcon />
                    <div>
                        <p>Free Delivery</p>
                        <span>100% Free for all orders</span>
                    </div>
                </FeatureItem>
                <FeatureItem>
                    <HoursIcon />
                    <div>
                        <p>Great Support 24/7</p>
                        <span>We care your experiences</span>
                    </div>
                </FeatureItem>
                <FeatureItem>
                    <ShieldIcon />
                    <div>
                        <p>Secure Payment</p>
                        <span>100% Secure Payment Method</span>
                    </div>
                </FeatureItem>
            </FeaturesContainer>
        </MicrogreensSection>
    );
};

export default Main;
