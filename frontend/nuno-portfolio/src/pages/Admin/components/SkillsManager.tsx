import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface Skill {
    id: number;
    name: string;
    category: string;
    icon: string;
}

const SkillsManager: React.FC = () => {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentSkill, setCurrentSkill] = useState<Partial<Skill>>({});
    const { token } = useAuth();

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/skills');
            const data = await response.json();
            setSkills(data);
        } catch (error) {
            console.error('Error fetching skills:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this skill?')) return;

        try {
            await fetch(`http://localhost:3000/api/skills/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            fetchSkills();
        } catch (error) {
            console.error('Error deleting skill:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEditing
            ? `http://localhost:3000/api/skills/${currentSkill.id}`
            : 'http://localhost:3000/api/skills';

        const method = isEditing ? 'PATCH' : 'POST';

        try {
            await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(currentSkill)
            });
            setIsEditing(false);
            setCurrentSkill({});
            fetchSkills();
        } catch (error) {
            console.error('Error saving skill:', error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 className="text-xl font-bold">Skills</h2>
                <button
                    onClick={() => { setIsEditing(false); setCurrentSkill({}); }}
                    className="btn btn-primary"
                >
                    Add New Skill
                </button>
            </div>

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Name"
                        value={currentSkill.name || ''}
                        onChange={e => setCurrentSkill({ ...currentSkill, name: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Category (e.g., Frontend, Backend)"
                        value={currentSkill.category || ''}
                        onChange={e => setCurrentSkill({ ...currentSkill, category: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Icon (React Icon name)"
                        value={currentSkill.icon || ''}
                        onChange={e => setCurrentSkill({ ...currentSkill, icon: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                    />
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? 'Update Skill' : 'Create Skill'}
                    </button>
                </div>
            </form>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {skills.map(skill => (
                    <div key={skill.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 className="font-bold">{skill.name}</h3>
                            <p className="text-sm text-gray-400">{skill.category}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => { setIsEditing(true); setCurrentSkill(skill); }}
                                className="btn btn-secondary"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(skill.id)}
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

export default SkillsManager;
