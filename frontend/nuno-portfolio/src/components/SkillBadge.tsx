import React from 'react';
import './SkillBadge.css';

interface SkillBadgeProps {
    name: string;
    category?: 'language' | 'tool' | 'cloud' | 'other';
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ name, category = 'other' }) => {
    return (
        <div className={`skill-badge category-${category}`}>
            {name}
        </div>
    );
};

export default SkillBadge;
