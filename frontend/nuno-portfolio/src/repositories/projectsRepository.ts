import { API_BASE_URL, getDefaultHeaders, handleApiError } from './apiConfig';
import type { Project, ProjectInput } from './types';

export const projectsRepository = {
    /**
     * Récupère tous les projets
     */
    getAll: async (): Promise<Project[]> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/projects`);

            if (!response.ok) {
                throw new Error('Failed to fetch projects');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Crée un nouveau projet
     */
    create: async (data: ProjectInput, token: string): Promise<Project> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/projects`, {
                method: 'POST',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to create project');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Met à jour un projet existant
     */
    update: async (id: number, data: Partial<ProjectInput>, token: string): Promise<Project> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/projects/${id}`, {
                method: 'PATCH',
                headers: getDefaultHeaders(token),
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Failed to update project');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },

    /**
     * Supprime un projet
     */
    delete: async (id: number, token: string): Promise<void> => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/projects/${id}`, {
                method: 'DELETE',
                headers: getDefaultHeaders(token),
            });

            if (!response.ok) {
                throw new Error('Failed to delete project');
            }
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },
};
