import { API_BASE_URL, getDefaultHeaders, handleApiError } from './apiConfig';
import type { Skill, SkillInput } from './types';

export const skillsRepository = {
    /**
     * Récupère toutes les compétences
     */
    getAll: async (): Promise<Skill[]> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/skills`);

            if (!response.ok) {
                throw new Error('Failed to fetch skills');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Crée une nouvelle compétence
     */
    create: async (data: SkillInput, token: string): Promise<Skill> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/skills`, {
                method: 'POST',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to create skill');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Met à jour une compétence existante
     */
    update: async (id: number, data: Partial<SkillInput>, token: string): Promise<Skill> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/skills/${id}`, {
                method: 'PATCH',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to update skill');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Supprime une compétence
     */
    delete: async (id: number, token: string): Promise<void> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/skills/${id}`, {
                method: 'DELETE',
                headers: getDefaultHeaders(token),
            });

            if (!response.ok) {
                throw new Error('Failed to delete skill');
            }
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },
};
