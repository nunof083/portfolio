import React from 'react';
import { 
    SiLinux, 
    SiAnsible, 
    SiJenkins, 
    SiDocker, 
    SiKubernetes, 
    SiGit,
    SiReact,
    SiTypescript,
    SiJavascript,
    SiNodedotjs,
    SiHtml5,
    SiCss3,
    SiPython,
    SiGo,
    SiMysql,
    SiPostgresql,
    SiMongodb,
    SiRedis,
    SiNginx,
    SiApache,
    SiTerraform,
    SiAmazonaws,
    SiGooglecloud,
    SiMicrosoftazure
} from 'react-icons/si';
import { FaCode } from 'react-icons/fa';
import { IconType } from 'react-icons';

export const getIconForSkill = (skillName: string, iconName?: string): React.ReactElement => {
    // Map of icon names (from DB) or skill names to Icon components
    const iconMap: { [key: string]: IconType } = {
        // OS & DevOps
        'linux': SiLinux,
        'ansible': SiAnsible,
        'jenkins': SiJenkins,
        'docker': SiDocker,
        'kubernetes': SiKubernetes,
        'k8s': SiKubernetes,
        'git': SiGit,
        'terraform': SiTerraform,
        'aws': SiAmazonaws,
        'gcp': SiGooglecloud,
        'azure': SiMicrosoftazure,
        'nginx': SiNginx,
        'apache': SiApache,

        // Languages & Frameworks
        'react': SiReact,
        'typescript': SiTypescript,
        'ts': SiTypescript,
        'javascript': SiJavascript,
        'js': SiJavascript,
        'node': SiNodedotjs,
        'nodejs': SiNodedotjs,
        'html': SiHtml5,
        'css': SiCss3,
        'python': SiPython,
        'go': SiGo,
        'golang': SiGo,

        // Databases
        'mysql': SiMysql,
        'postgresql': SiPostgresql,
        'postgres': SiPostgresql,
        'mongodb': SiMongodb,
        'redis': SiRedis,
    };

    // Try to find by explicit icon name first
    if (iconName && iconMap[iconName.toLowerCase()]) {
        const Icon = iconMap[iconName.toLowerCase()];
        return <Icon className="tech-icon" />;
    }

    // Try to find by skill name
    const normalizedName = skillName.toLowerCase().replace(/\s+/g, '');
    if (iconMap[normalizedName]) {
        const Icon = iconMap[normalizedName];
        return <Icon className="tech-icon" />;
    }

    // Fallback icon
    return <FaCode className="tech-icon" />;
};
