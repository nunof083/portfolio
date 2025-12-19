import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface Project {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    githubLink: string;
    demoLink: string;
    imageUrl: string;
}

const ProjectsManager: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
    const { token } = useAuth();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/projects');
            const data = await response.json();
            setProjects(data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;

        try {
            await fetch(`http://localhost:3000/api/projects/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            fetchProjects();
        } catch (error) {
            console.error('Error deleting project:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEditing
            ? `http://localhost:3000/api/projects/${currentProject.id}`
            : 'http://localhost:3000/api/projects';

        const method = isEditing ? 'PATCH' : 'POST';

        try {
            await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(currentProject)
            });
            setIsEditing(false);
            setCurrentProject({});
            fetchProjects();
        } catch (error) {
            console.error('Error saving project:', error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 className="text-xl font-bold">Projects</h2>
                <button
                    onClick={() => { setIsEditing(false); setCurrentProject({}); }}
                    className="btn btn-primary"
                >
                    Add New Project
                </button>
            </div>

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Title"
                        value={currentProject.title || ''}
                        onChange={e => setCurrentProject({ ...currentProject, title: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={currentProject.description || ''}
                        onChange={e => setCurrentProject({ ...currentProject, description: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Tech Stack (comma separated)"
                        value={currentProject.techStack?.join(',') || ''}
                        onChange={e => setCurrentProject({ ...currentProject, techStack: e.target.value.split(',') })}
                        className="p-2 rounded bg-gray-700 text-white"
                    />
                    <input
                        type="text"
                        placeholder="GitHub Link"
                        value={currentProject.githubLink || ''}
                        onChange={e => setCurrentProject({ ...currentProject, githubLink: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                    />
                    <input
                        type="text"
                        placeholder="Demo Link"
                        value={currentProject.demoLink || ''}
                        onChange={e => setCurrentProject({ ...currentProject, demoLink: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                    />
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={currentProject.imageUrl || ''}
                        onChange={e => setCurrentProject({ ...currentProject, imageUrl: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                    />
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? 'Update Project' : 'Create Project'}
                    </button>
                </div>
            </form>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {projects.map(project => (
                    <div key={project.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 className="font-bold">{project.title}</h3>
                            <p className="text-sm text-gray-400">{project.description.substring(0, 100)}...</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => { setIsEditing(true); setCurrentProject(project); }}
                                className="btn btn-secondary"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(project.id)}
                                className="btn btn-primary"
                                style={{ background: '#ef4444', borderColor: '#ef4444' }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsManager;
