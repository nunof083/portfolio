import React from 'react';
import { Hero, AboutSection, Skills, Learning } from '@/components/sections';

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
