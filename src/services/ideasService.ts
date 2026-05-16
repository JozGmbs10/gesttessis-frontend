import { ApiResponse } from "../interfaces/api";
import { Idea, IdeaCreacion, IdeaSeparada, IdeaUsada } from "../interfaces/idea";
import { useAuthStore } from "../store/authStore";

export const createIdeaRegistrada = async (formData: IdeaCreacion): Promise<void> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/i/api/idea/registrada`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
        }
    );

    if (!response.ok) {
        // Intentar parsear la respuesta como JSON para obtener el error
        let errorResponse: ApiResponse;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al registrar la idea, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al registrar la idea. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }
};

export const createIdeaUsada = async (formData: IdeaUsada): Promise<void> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/i/api/idea/usada`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
        }
    );

    if (!response.ok) {
        // Intentar parsear la respuesta como JSON para obtener el error
        let errorResponse: ApiResponse;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al registrar la idea, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al registrar la idea. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }
};

export const getIdeasRegistradas = async (): Promise<Idea[]> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/i/api/idea/registrada`,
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
            throw new Error("Error al obtener las ideas, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener las ideas. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna las ideas en caso de éxito
    const ideas: ApiResponse<Idea[]> = await response.json();
    return ideas.success ? ideas.data || [] : [];
};

export const getIdeasSeparadasByCodigoAlumno = async (codigoAlumno: string): Promise<IdeaSeparada[]> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/i/api/idea/separada/by-codigo-alumno/${codigoAlumno}`,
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
            throw new Error("Error al obtener las ideas, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al obtener las ideas. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }

    // Retorna las ideas en caso de éxito
    const ideas: ApiResponse<IdeaSeparada[]> = await response.json();
    return ideas.success ? ideas.data || [] : [];
};

export const updateIdeaValidation = async (body: string): Promise<void> => {
    const token = useAuthStore.getState().token;
    if (!token) {
        throw new Error("No se encontró el token de autenticación.");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/i/api/idea/validada`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: body,
        }
    );

    if (!response.ok) {
        // Intentar parsear la respuesta como JSON para obtener el error
        let errorResponse: ApiResponse;
        try {
            errorResponse = await response.json();
        } catch {
            throw new Error("Error al validar la idea, intente nuevamente.");
        }

        if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
        ) {
            throw new Error("Error al validar la idea. " + errorResponse.message);
        } else {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
    }
};