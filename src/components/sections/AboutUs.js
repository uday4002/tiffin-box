import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  display: flex;
  align-items: center;
  gap: 4rem;
  background-color: #111;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 3rem 1rem;
    gap: 2rem;
  }
`;

const ImageContainer = styled.div`
  flex: 1;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;

  img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.02);
    }
  }
`;

const Content = styled.div`
  flex: 1;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.3s;
`;

const Tag = styled.span`
  color: var(--primary-color);
  font-weight: 500;
  margin-bottom: 1rem;
  display: block;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Description = styled.p`
  margin-bottom: 2rem;
  line-height: 1.6;
  opacity: 0.9;
`;

const Button = styled.button`
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  color: var(--text-color);
  border-radius: 4px;
  font-weight: 500;
  transition: transform 0.3s ease, background-color 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    background-color: #ffb52e;
  }
`;

const AboutUs = () => {
    return (
        <Section>
            <ImageContainer>
                <img src="/images/about/team.jpg" alt="Our Team" />
            </ImageContainer>
            <Content>
                <Tag>ABOUT US</Tag>
                <Title>EXPERIENCE AUTHENTIC SOUTH INDIAN FLAVORS AT THE TIFFIN BOX</Title>
                <Description>
                    At Tiffin Box, we bring you the authentic tastes of South India, crafted with
                    traditional recipes and the finest ingredients. Our expert chefs ensure every
                    dish tells a story of rich culinary heritage and passionate cooking.
                </Description>
                <Button>Learn More →</Button>
            </Content>
        </Section>
    );
};

export default AboutUs;