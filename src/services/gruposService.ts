import { Alumno } from "../interfaces/alumno";
import { ApiResponse } from "../interfaces/api";
import { useAuthStore } from "../store/authStore";

export const createGrupo = async (asignaturaId: string, alumnos: Alumno[]): Promise<void> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/a/api/asignatura/createGrupo/${asignaturaId}`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(alumnos),
        }
    );

    if (!response.ok) {
        // Intentar parsear la respuesta como JSON para obtener el error
        let errorResponse: ApiResponse<any>;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al registrar grupo, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al registrar grupo. " + errorResponse.message);
        } else {
            throw new Error("Error desconocido del servidor.");
        }
    }
};