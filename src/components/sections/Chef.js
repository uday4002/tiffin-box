import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  background-color: #000;
  text-align: center;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Tag = styled.span`
  color: var(--primary-color);
  font-weight: 500;
  margin-bottom: 1rem;
  display: block;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.2s;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ChefContainer = styled.div`
  display: flex;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const ChefImage = styled.div`
  flex: 1;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.4s;

  img {
    width: 100%;
    max-width: 400px;
    border-radius: 8px;
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.02);
    }
  }
`;

const ChefInfo = styled.div`
  flex: 1;
  text-align: left;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.6s;
`;

const ChefName = styled.h3`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
`;

const ChefTitle = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.8;
`;

const ChefDescription = styled.p`
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const Signature = styled.img`
  height: 60px;
  margin-top: 1rem;
`;

const Chef = () => {
    return (
        <Section>
            <Tag>CHEF</Tag>
            <Title>OUR BRAND CHEF</Title>
            <ChefContainer>
                <ChefImage>
                    <img src="/images/about/chef.jpg" alt="Chef Jomon" />
                </ChefImage>
                <ChefInfo>
                    <ChefName>Chef Jomon</ChefName>
                    <ChefTitle>Master Chef at Tiffin Box</ChefTitle>
                    <ChefDescription>
                        With over 15 years of experience in authentic South Indian cuisine,
                        Chef Jomon brings his passion and expertise to every dish served at
                        Tiffin Box. His commitment to traditional flavors and innovative
                        presentation has made our restaurant a destination for food lovers.
                    </ChefDescription>
                    <Signature src="/images/signature.png" alt="Chef's Signature" />
                </ChefInfo>
            </ChefContainer>
        </Section>
    );
};

export default Chef;