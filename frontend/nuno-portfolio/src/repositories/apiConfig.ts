// Configuration de base pour les appels API
export const API_BASE_URL = '';

// Types de réponse génériques
export interface ApiResponse<T> {
    data?: T;
    error?: string;
}

// Headers par défaut
export const getDefaultHeaders = (token?: string): HeadersInit => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
};

// Fonction utilitaire pour gérer les erreurs
export const handleApiError = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    return 'Une erreur inattendue est survenue';
};

// Fonction utilitaire pour les requêtes fetch
export const apiFetch = async <T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            ...getDefaultHeaders(),
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
};
