import { ApiResponse } from "../interfaces/api";
import { Intermediario } from "../interfaces/intermediario";
import { useAuthStore } from "../store/authStore";

export const getIntermediario = async (codigoIntermediario: string): Promise<Intermediario | null> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/u/api/intermediarios/${codigoIntermediario}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        }
    );

    if (!response.ok) {
        // Intentar parsear la respuesta como JSON para obtener el error
        let errorResponse: ApiResponse;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al obtener la información del intermediario, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener la información del intermediario. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna la información del intermediario en caso de éxito
    const infoIntermediario: any[] = await response.json();
    const intermediario = infoIntermediario.find((item) => item.rol === "Intermediario");
    
    return intermediario || null;
};