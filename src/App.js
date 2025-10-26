import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import GlobalStyles from './styles/GlobalStyles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedMenu from './components/sections/FeaturedMenu';
import AboutUs from './components/sections/AboutUs';
import Chef from './components/sections/Chef';
import Testimonials from './components/sections/Testimonials';
import Locations from './components/sections/Locations';
import Newsletter from './components/sections/Newsletter';
import Footer from './components/sections/Footer';

function App() {
  return (
    <Router>
      <GlobalStyles />
      <Navbar />
      <Hero />
      <FeaturedMenu />
      <AboutUs />
      <Chef />
      <Testimonials />
      <Locations />
      <Newsletter />
      <Footer />
    </Router>
  );
}

export default App;
