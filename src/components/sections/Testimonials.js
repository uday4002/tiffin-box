import React from 'react';
import styled from 'styled-components';
import { FaStar } from 'react-icons/fa';

const Section = styled.section`
  padding: 5rem 2rem;
  background-color: #000;
  text-align: center;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const TestimonialCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 8px;
  text-align: left;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Stars = styled.div`
  color: var(--primary-color);
  margin-bottom: 1rem;
  display: flex;
  gap: 0.25rem;
`;

const Comment = styled.p`
  margin-bottom: 1.5rem;
  line-height: 1.6;
  font-style: italic;
`;

const CustomerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CustomerImage = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
`;

const CustomerName = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
`;

const CustomerLocation = styled.p`
  font-size: 0.9rem;
  opacity: 0.7;
`;

const testimonials = [
    {
        id: 1,
        rating: 5,
        comment: "Beautifully crafted south Indian dishes with the finest ingredients and exceptional service. The flavors are second to none.",
        name: "Sarah Thompson",
        location: "New York",
        image: "/images/customer1.jpg"
    },
    {
        id: 2,
        rating: 5,
        comment: "The authentic taste transports me back to South India. Every dish is prepared with passion and attention to detail.",
        name: "David Chen",
        location: "San Francisco",
        image: "/images/customer2.jpg"
    },
    {
        id: 3,
        rating: 5,
        comment: "A culinary gem! The dosas are crispy, and the curries are bursting with flavors. A must-visit for Indian food lovers.",
        name: "Mary Ellis",
        location: "Chicago",
        image: "/images/customer3.jpg"
    },
    {
        id: 4,
        rating: 5,
        comment: "Outstanding quality and service. The menu offers a perfect blend of traditional and innovative South Indian dishes.",
        name: "John Parker",
        location: "Boston",
        image: "/images/customer4.jpg"
    }
];

const Testimonials = () => {
    return (
        <Section>
            <Title>WHAT OUR CUSTOMERS SAYS</Title>
            <TestimonialsGrid>
                {testimonials.map((testimonial, index) => (
                    <TestimonialCard
                        key={testimonial.id}
                        style={{ animationDelay: `${index * 0.2}s` }}
                    >
                        <Stars>
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <FaStar key={i} />
                            ))}
                        </Stars>
                        <Comment>{testimonial.comment}</Comment>
                        <CustomerInfo>
                            <CustomerImage src={testimonial.image} alt={testimonial.name} />
                            <div>
                                <CustomerName>{testimonial.name}</CustomerName>
                                <CustomerLocation>{testimonial.location}</CustomerLocation>
                            </div>
                        </CustomerInfo>
                    </TestimonialCard>
                ))}
            </TestimonialsGrid>
        </Section>
    );
};

export default Testimonials;