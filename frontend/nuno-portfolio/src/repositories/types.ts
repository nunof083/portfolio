// Types/Interfaces pour les entités de l'API

export interface Learning {
    id: number;
    topic: string;
    description: string;
}

export interface LearningInput {
    topic: string;
    description: string;
}

export interface Experience {
    id: number;
    role: string;
    company: string;
    period: string;
    description: string;
    type: 'work' | 'education';
}

export interface ExperienceInput {
    role: string;
    company: string;
    period: string;
    description: string;
    type: 'work' | 'education';
}

export interface Skill {
    id: number;
    name: string;
    category: string;
    icon: string;
}

export interface SkillInput {
    name: string;
    category: string;
    icon?: string;
}

export interface Project {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    githubLink: string;
    demoLink: string;
    imageUrl: string;
}

export interface ProjectInput {
    title: string;
    description: string;
    techStack?: string[];
    githubLink?: string;
    demoLink?: string;
    imageUrl?: string;
}

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}
