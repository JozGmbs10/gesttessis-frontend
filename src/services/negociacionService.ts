import { ApiResponse } from "../interfaces/api";
import { Negociaciones } from "../interfaces/negociaciones";
import { useAuthStore } from "../store/authStore";

export const getNegociacionesExterno = async (codigo: string): Promise<Negociaciones[]> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/negociaciones/externos/${codigo}`,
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
            throw new Error("Error al obtener las negociaciones, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener las negociaciones. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna las negociaciones en caso de éxito
    const negociaciones: ApiResponse<Negociaciones[]> = await response.json();
    return negociaciones.success ? negociaciones.data || [] : [];
};

export const getNegociacionesIntermediario = async (): Promise<Negociaciones[]> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/negociaciones`,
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
            throw new Error("Error al obtener las negociaciones, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener las negociaciones. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna las negociaciones en caso de éxito
    const negociaciones: ApiResponse<Negociaciones[]> = await response.json();
    return negociaciones.success ? negociaciones.data || [] : [];
};