import { ApiResponse } from "../interfaces/api";
import { TesisPublicacion } from "../interfaces/tesis";
import { useAuthStore } from "../store/authStore";

export const getTesis = async (): Promise<TesisPublicacion[]> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/tesis`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        }
    );

    if (!response.ok) {

        let errorResponse: ApiResponse;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al obtener las tesis, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener las tesis. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna las tesis en caso de éxito
    const tesis: ApiResponse<TesisPublicacion[]> = await response.json();
    return tesis.success ? tesis.data || [] : [];
};