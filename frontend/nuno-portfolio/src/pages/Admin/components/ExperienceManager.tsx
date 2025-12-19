import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { experienceRepository } from '../../../repositories';
import type { Experience, ExperienceInput } from '../../../repositories';

const ExperienceManager: React.FC = () => {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentExperience, setCurrentExperience] = useState<Partial<Experience>>({ type: 'work' });
    const { token } = useAuth();

    useEffect(() => {
        fetchExperiences();
    }, []);

    const fetchExperiences = async () => {
        try {
            const data = await experienceRepository.getAll();
            setExperiences(data);
        } catch (error) {
            console.error('Error fetching experience:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this experience?')) return;

        try {
            await experienceRepository.delete(id, token!);
            fetchExperiences();
        } catch (error) {
            console.error('Error deleting experience:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (isEditing && currentExperience.id) {
                await experienceRepository.update(currentExperience.id, currentExperience, token!);
            } else {
                await experienceRepository.create(currentExperience as ExperienceInput, token!);
            }
            setIsEditing(false);
            setCurrentExperience({ type: 'work' });
            fetchExperiences();
        } catch (error) {
            console.error('Error saving experience:', error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 className="text-xl font-bold">Experience</h2>
                <button
                    onClick={() => { setIsEditing(false); setCurrentExperience({ type: 'work' }); }}
                    className="btn btn-primary"
                >
                    Add New Experience
                </button>
            </div>

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <select
                        value={currentExperience.type}
                        onChange={e => setCurrentExperience({ ...currentExperience, type: e.target.value as 'work' | 'education' })}
                        className="p-2 rounded bg-gray-700 text-white"
                    >
                        <option value="work">Work</option>
                        <option value="education">Education</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Role / Degree"
                        value={currentExperience.role || ''}
                        onChange={e => setCurrentExperience({ ...currentExperience, role: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Company / Institution"
                        value={currentExperience.company || ''}
                        onChange={e => setCurrentExperience({ ...currentExperience, company: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Period (e.g., 2020 - Present)"
                        value={currentExperience.period || ''}
                        onChange={e => setCurrentExperience({ ...currentExperience, period: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={currentExperience.description || ''}
                        onChange={e => setCurrentExperience({ ...currentExperience, description: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? 'Update Experience' : 'Create Experience'}
                    </button>
                </div>
            </form>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {experiences.map(exp => (
                    <div key={exp.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 className="font-bold">{exp.role}</h3>
                            <p className="text-sm text-gray-400">{exp.company} | {exp.period}</p>
                            <span className="text-xs bg-gray-700 px-2 py-1 rounded">{exp.type}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => { setIsEditing(true); setCurrentExperience(exp); }}
                                className="btn btn-secondary"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(exp.id)}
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

export default ExperienceManager;
