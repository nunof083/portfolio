import React from 'react';
import Hero from '../../sections/Hero';
import AboutSection from '../About/components/About';
import Skills from '../../sections/Skills';
import Learning from '../../sections/Learning';

const Home: React.FC = () => {
    return (
        <div className="page-home">
            <Hero />
            <AboutSection />
            <Skills />
            <Learning />
        </div>
    );
};

export default Home;
