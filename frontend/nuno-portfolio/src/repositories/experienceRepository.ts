import { API_BASE_URL, getDefaultHeaders, handleApiError } from './apiConfig';
import type { Experience, ExperienceInput } from './types';

export const experienceRepository = {
    /**
     * Récupère toutes les expériences
     */
    getAll: async (): Promise<Experience[]> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/experience`);

            if (!response.ok) {
                throw new Error('Failed to fetch experiences');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Crée une nouvelle expérience
     */
    create: async (data: ExperienceInput, token: string): Promise<Experience> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/experience`, {
                method: 'POST',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to create experience');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Met à jour une expérience existante
     */
    update: async (id: number, data: Partial<ExperienceInput>, token: string): Promise<Experience> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/experience/${id}`, {
                method: 'PATCH',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to update experience');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Supprime une expérience
     */
    delete: async (id: number, token: string): Promise<void> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/experience/${id}`, {
                method: 'DELETE',
                headers: getDefaultHeaders(token),
            });

            if (!response.ok) {
                throw new Error('Failed to delete experience');
            }
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },
};
