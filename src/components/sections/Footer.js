import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: #111;
  padding: 4rem 2rem 2rem;
  color: var(--text-color);

  @media (max-width: 768px) {
    padding: 3rem 1rem 1rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
`;

const FooterSection = styled.div`
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
`;

const Logo = styled.img`
  height: 60px;
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h3`
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  font-size: 1.2rem;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const FooterLink = styled(Link)`
  color: var(--text-color);
  transition: color 0.3s ease;

  &:hover {
    color: var(--primary-color);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialIcon = styled.a`
  color: var(--text-color);
  font-size: 1.5rem;
  transition: color 0.3s ease, transform 0.3s ease;

  &:hover {
    color: var(--primary-color);
    transform: translateY(-2px);
  }
`;

const BottomBar = styled.div`
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;

  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`;

const Copyright = styled.p`
  opacity: 0.7;
  font-size: 0.9rem;
`;

const Footer = () => {
    return (
        <FooterContainer>
            <FooterContent>
                <FooterSection style={{ animationDelay: '0.1s' }}>
                    <Logo src="/logo.png" alt="Tiffin Box" />
                    <p>Experience authentic South Indian cuisine at its finest.</p>
                    <SocialLinks>
                        <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                            <FaFacebook />
                        </SocialIcon>
                        <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </SocialIcon>
                        <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                            <FaTwitter />
                        </SocialIcon>
                        <SocialIcon href="#" target="_blank" rel="noopener noreferrer">
                            <FaYoutube />
                        </SocialIcon>
                    </SocialLinks>
                </FooterSection>

                <FooterSection style={{ animationDelay: '0.2s' }}>
                    <SectionTitle>Quick Links</SectionTitle>
                    <FooterLinks>
                        <FooterLink to="/">Home</FooterLink>
                        <FooterLink to="/menu">Menu</FooterLink>
                        <FooterLink to="/about">About Us</FooterLink>
                        <FooterLink to="/book-table">Book a Table</FooterLink>
                        <FooterLink to="/contact">Contact</FooterLink>
                    </FooterLinks>
                </FooterSection>

                <FooterSection style={{ animationDelay: '0.3s' }}>
                    <SectionTitle>Contact Info</SectionTitle>
                    <ContactInfo>
                        <p>123 Food Street,</p>
                        <p>New York, NY 10001</p>
                        <p>Phone: +1 (212) 555-0123</p>
                        <p>Email: info@tiffinbox.com</p>
                    </ContactInfo>
                </FooterSection>

                <FooterSection style={{ animationDelay: '0.4s' }}>
                    <SectionTitle>Opening Hours</SectionTitle>
                    <ContactInfo>
                        <p>Monday - Friday</p>
                        <p>11:00 AM - 10:00 PM</p>
                        <p>Saturday - Sunday</p>
                        <p>12:00 PM - 11:00 PM</p>
                    </ContactInfo>
                </FooterSection>
            </FooterContent>

            <BottomBar>
                <Copyright>
                    © {new Date().getFullYear()} Tiffin Box. All rights reserved.
                </Copyright>
            </BottomBar>
        </FooterContainer>
    );
};

export default Footer;