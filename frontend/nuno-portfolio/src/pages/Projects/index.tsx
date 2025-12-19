import React from 'react';
import ProjectsSection from '../../sections/Projects';
import '../../components/Section.css';

const Projects: React.FC = () => {
    return (
        <div className="page-projects" style={{ paddingTop: '80px' }}>
            <ProjectsSection />
        </div>
    );
};

export default Projects;
