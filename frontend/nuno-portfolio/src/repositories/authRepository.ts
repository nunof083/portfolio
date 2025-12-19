import { API_BASE_URL, getDefaultHeaders, handleApiError } from './apiConfig';
import type { LoginCredentials, LoginResponse } from './types';

export const authRepository = {
    /**
     * Authentifie un utilisateur avec ses identifiants
     */
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: getDefaultHeaders(),
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            return response.json();
        } catch (error) {
            throw new Error(handleApiError(error));
        }
    },
};
