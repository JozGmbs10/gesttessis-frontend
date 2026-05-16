import { ApiResponse } from "../interfaces/api";
import { AgenteExterno } from "../interfaces/intermediario";
import { useAuthStore } from "../store/authStore";

export const getAgenteExterno = async (codigoAgenteExterno: string): Promise<AgenteExterno | null> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/u/api/externos/${codigoAgenteExterno}`,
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
            throw new Error("Error al obtener la información del agente externo, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener la información del agente externo. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna la información del agente externo en caso de éxito
    const infoAgenteExterno: any[] = await response.json();
    const agenteExterno = infoAgenteExterno.find((item) => item.rol === "AgenteExterno");
    
    return agenteExterno || null;
};