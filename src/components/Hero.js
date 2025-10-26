import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 0 1rem;
    text-align: center;
  }
`;

const HeroContent = styled.div`
  max-width: 600px;
  animation: fadeIn 1s ease-out;

  @media (max-width: 768px) {
    margin: 0 auto;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  letter-spacing: 2px;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: var(--text-color);
  padding: 1rem 2rem;
  border-radius: 4px;
  font-weight: 500;
  transition: transform 0.3s ease, background-color 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    background-color: #ffb52e;
  }
`;

const HeroImage = styled.div`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 50%;
  animation: fadeIn 1s ease-out 0.5s forwards;
  opacity: 0;

  img {
    width: 100%;
    height: auto;
  }

  @media (max-width: 768px) {
    position: relative;
    width: 100%;
    margin-top: 2rem;
    transform: none;
    top: 0;
  }
`;

const Hero = () => {
    return (
        <HeroSection>
            <HeroContent>
                <Title>AUTHENTIC SOUTH INDIAN CUISINE</Title>
                <Subtitle>
                    Experience the rich flavors and traditional recipes of South India,
                    crafted with care and served with love.
                </Subtitle>
                <CTAButton to="/order">Order Now</CTAButton>
            </HeroContent>
            <HeroImage>
                <img src="/hero-dish.png" alt="South Indian Dish" />
            </HeroImage>
        </HeroSection>
    );
};

export default Hero;