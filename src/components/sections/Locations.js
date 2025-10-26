import React from 'react';
import styled from 'styled-components';
import { FaMapMarkerAlt } from 'react-icons/fa';

const Section = styled.section`
  padding: 5rem 2rem;
  background-color: #111;
  text-align: center;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 3rem;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.2s;
`;

const LocationsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  flex-wrap: wrap;
`;

const LocationCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 8px;
  width: 300px;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const MapContainer = styled.div`
  margin-bottom: 1.5rem;
  border-radius: 8px;
  overflow: hidden;
  height: 200px;
  background: #222;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const LocationName = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
`;

const Address = styled.p`
  margin-bottom: 1rem;
  line-height: 1.6;
`;

const ContactInfo = styled.p`
  font-size: 0.9rem;
  opacity: 0.8;
`;

const StoreButton = styled.button`
  margin-top: 3rem;
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  color: var(--text-color);
  border-radius: 4px;
  font-weight: 500;
  transition: transform 0.3s ease, background-color 0.3s ease;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards 0.4s;

  &:hover {
    transform: translateY(-2px);
    background-color: #ffb52e;
  }
`;

const locations = [
    {
        id: 1,
        name: "Manhattan",
        address: "123 Food Street, New York, NY 10001",
        phone: "+1 (212) 555-0123",
        mapImage: "/images/location-ny.jpg"
    },
    {
        id: 2,
        name: "Brooklyn",
        address: "456 Cuisine Ave, Brooklyn, NY 11201",
        phone: "+1 (718) 555-0456",
        mapImage: "/images/location-bk.jpg"
    },
    {
        id: 3,
        name: "Queens",
        address: "789 Flavor Blvd, Queens, NY 11101",
        phone: "+1 (347) 555-0789",
        mapImage: "/images/location-qn.jpg"
    }
];

const Locations = () => {
    return (
        <Section>
            <Title>FIND US AT THESE</Title>
            <Subtitle>CONVENIENT LOCATIONS</Subtitle>
            <LocationsContainer>
                {locations.map((location, index) => (
                    <LocationCard
                        key={location.id}
                        style={{ animationDelay: `${index * 0.2}s` }}
                    >
                        <MapContainer>
                            <img src={location.mapImage} alt={location.name} />
                        </MapContainer>
                        <LocationName>
                            <FaMapMarkerAlt /> {location.name}
                        </LocationName>
                        <Address>{location.address}</Address>
                        <ContactInfo>{location.phone}</ContactInfo>
                    </LocationCard>
                ))}
            </LocationsContainer>
            <StoreButton>Find Stores →</StoreButton>
        </Section>
    );
};

export default Locations;