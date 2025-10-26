import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  text-align: center;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 3rem;
  color: var(--text-color);
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const MenuItem = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const MenuImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${MenuItem}:hover & {
    transform: scale(1.05);
  }
`;

const MenuInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.8);
  text-align: center;
`;

const DishName = styled.h3`
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
`;

const Price = styled.span`
  color: var(--primary-color);
  font-weight: bold;
`;

const ExploreButton = styled.button`
  margin-top: 3rem;
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  color: var(--text-color);
  border-radius: 4px;
  font-weight: 500;
  transition: transform 0.3s ease, background-color 0.3s ease;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;

  &:hover {
    transform: translateY(-2px);
    background-color: #ffb52e;
  }
`;

const featuredDishes = [
    {
        id: 1,
        name: 'Chicken Chettinad',
        price: '$9.99',
        image: '/images/chicken-chettinad.jpg'
    },
    {
        id: 2,
        name: 'Masala Dosa',
        price: '$7.99',
        image: '/images/masala-dosa.jpg'
    },
    {
        id: 3,
        name: 'Kerala Fish Curry',
        price: '$11.99',
        image: '/images/fish-curry.jpg'
    }
];

const FeaturedMenu = () => {
    return (
        <Section>
            <Title>DISCOVER OUR MOST POPULAR DISHES</Title>
            <MenuGrid>
                {featuredDishes.map((dish, index) => (
                    <MenuItem key={dish.id} style={{ animationDelay: `${index * 0.2}s` }}>
                        <MenuImage src={dish.image} alt={dish.name} />
                        <MenuInfo>
                            <DishName>{dish.name}</DishName>
                            <Price>{dish.price}</Price>
                        </MenuInfo>
                    </MenuItem>
                ))}
            </MenuGrid>
            <ExploreButton>Explore Full Menu →</ExploreButton>
        </Section>
    );
};

export default FeaturedMenu;