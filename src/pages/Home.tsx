import React from 'react';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import FooterSection from '../components/FooterSection'; 

const Home = () => {
    return (
        <div>
            <HeroSection />
            <ServicesSection />
            <FooterSection /> 
        </div>
    );
};

export default Home;