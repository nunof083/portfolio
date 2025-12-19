import { API_BASE_URL, getDefaultHeaders, handleApiError } from './apiConfig';
import type { Learning, LearningInput } from './types';

export const learningRepository = {
    /**
     * Récupère tous les éléments de learning
     */
    getAll: async (): Promise<Learning[]> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/learning`);

            if (!response.ok) {
                throw new Error('Failed to fetch learning items');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Crée un nouvel élément de learning
     */
    create: async (data: LearningInput, token: string): Promise<Learning> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/learning`, {
                method: 'POST',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to create learning item');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Met à jour un élément de learning existant
     */
    update: async (id: number, data: Partial<LearningInput>, token: string): Promise<Learning> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/learning/${id}`, {
                method: 'PATCH',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to update learning item');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Supprime un élément de learning
     */
    delete: async (id: number, token: string): Promise<void> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/learning/${id}`, {
                method: 'DELETE',
                headers: getDefaultHeaders(token),
            });

            if (!response.ok) {
                throw new Error('Failed to delete learning item');
            }
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },
};
