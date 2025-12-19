import React from 'react';
import AboutSection from './components/About';
import Skills from '../../sections/Skills';
import '../../components/Section.css';
import Learning from '../../sections/Learning';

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
