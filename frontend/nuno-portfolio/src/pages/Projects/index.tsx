import React from 'react';
import { Projects as ProjectsSection } from '@/components/sections';
import '@/components/common/Section/Section.css';

const Projects: React.FC = () => {
    return (
        <div className="page-projects" style={{ paddingTop: '80px' }}>
            <ProjectsSection />
        </div>
    );
};

export default Projects;
