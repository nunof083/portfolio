import React from 'react';
import { AboutSection, Skills, Learning } from '@/components/sections';
import '@/components/common/Section/Section.css';

const About: React.FC = () => {
    return (
        <div className="page-about" style={{ paddingTop: '80px' }}>
            <AboutSection />
            <Skills />
            <Learning />
        </div>
    );
};

export default About;
