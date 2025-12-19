import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface Learning {
    id: number;
    topic: string;
    description: string;
}

const LearningManager: React.FC = () => {
    const [learnings, setLearnings] = useState<Learning[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentLearning, setCurrentLearning] = useState<Partial<Learning>>({});
    const { token } = useAuth();

    useEffect(() => {
        fetchLearnings();
    }, []);

    const fetchLearnings = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/learning');
            const data = await response.json();
            setLearnings(data);
        } catch (error) {
            console.error('Error fetching learning:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure you want to delete this learning item?')) return;

        try {
            await fetch(`http://localhost:3000/api/learning/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            fetchLearnings();
        } catch (error) {
            console.error('Error deleting learning item:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEditing
            ? `http://localhost:3000/api/learning/${currentLearning.id}`
            : 'http://localhost:3000/api/learning';

        const method = isEditing ? 'PATCH' : 'POST';

        try {
            await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(currentLearning)
            });
            setIsEditing(false);
            setCurrentLearning({});
            fetchLearnings();
        } catch (error) {
            console.error('Error saving learning item:', error);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 className="text-xl font-bold">Learning</h2>
                <button
                    onClick={() => { setIsEditing(false); setCurrentLearning({}); }}
                    className="btn btn-primary"
                >
                    Add New Item
                </button>
            </div>

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Topic"
                        value={currentLearning.topic || ''}
                        onChange={e => setCurrentLearning({ ...currentLearning, topic: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={currentLearning.description || ''}
                        onChange={e => setCurrentLearning({ ...currentLearning, description: e.target.value })}
                        className="p-2 rounded bg-gray-700 text-white"
                        required
                    />
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? 'Update Item' : 'Create Item'}
                    </button>
                </div>
            </form>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {learnings.map(item => (
                    <div key={item.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 className="font-bold">{item.topic}</h3>
                            <p className="text-sm text-gray-400">{item.description}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => { setIsEditing(true); setCurrentLearning(item); }}
                                className="btn btn-secondary"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(item.id)}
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

export default LearningManager;
