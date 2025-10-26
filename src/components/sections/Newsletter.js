import React, { useState } from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 5rem 2rem;
  text-align: center;
  background-color: #000;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const Logo = styled.img`
  width: 80px;
  margin-bottom: 2rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.2s;
`;

const Description = styled.p`
  margin-bottom: 2rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.3s;
`;

const Form = styled.form`
  display: flex;
  gap: 1rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.4s;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-color);
  font-size: 1rem;

  &:focus {
    outline: 2px solid var(--primary-color);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const SubscribeButton = styled.button`
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  color: var(--text-color);
  border-radius: 4px;
  font-weight: 500;
  white-space: nowrap;
  transition: transform 0.3s ease, background-color 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    background-color: #ffb52e;
  }
`;

const Newsletter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle newsletter subscription
        console.log('Subscribing email:', email);
        setEmail('');
    };

    return (
        <Section>
            <Container>
                <Logo src="/logo.png" alt="Tiffin Box" />
                <Title>SUBSCRIBE TO OUR NEWSLETTER</Title>
                <Description>
                    Stay updated with our latest menu items, special offers, and events.
                    Join our community of food lovers!
                </Description>
                <Form onSubmit={handleSubmit}>
                    <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <SubscribeButton type="submit">Subscribe →</SubscribeButton>
                </Form>
            </Container>
        </Section>
    );
};

export default Newsletter;