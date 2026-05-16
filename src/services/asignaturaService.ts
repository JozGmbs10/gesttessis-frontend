import { ApiResponse } from "../interfaces/api";
import { Asignatura } from "../interfaces/asignatura";
import { useAuthStore } from "../store/authStore";

export const createAsignatura = async (data: Asignatura): Promise<void> => {
  const token = useAuthStore.getState().token;
  if (!token) {
    throw new Error("No se encontró el token de autenticación.");
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/a/api/asignatura`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    // Intentar parsear la respuesta como JSON para obtener el error
    let errorResponse: ApiResponse;
    try {
      errorResponse = await response.json();
    } catch {
      throw new Error("Error al registrar la asignatura, intente nuevamente.");
    }

    if (
      typeof errorResponse.success === 'boolean' &&
      typeof errorResponse.message === 'string'
    ) {
      throw new Error("Error al registrar la asignatura. " + errorResponse.message);
    } else {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
  }
};

export const getAsignaturas = async (): Promise<Asignatura[]> => {
  const token = useAuthStore.getState().token;
  if (!token) {
    throw new Error("No se encontró el token de autenticación.");
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/a/api/asignaturas`,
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
      throw new Error("Error al obtener las asignaturas, intente nuevamente.");
    }

    if (
      typeof errorResponse.success === 'boolean' &&
      typeof errorResponse.message === 'string'
    ) {
      throw new Error("Error al obtener las asignaturas. " + errorResponse.message);
    } else {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
  }

  // Retorna las asignaturas en caso de éxito
  const asignaturas: Asignatura[] = await response.json();
  return asignaturas;
};

export const getAsignaturasByProfesor = async (profesor: any): Promise<Asignatura[]> => {
  const token = useAuthStore.getState().token;
  if (!token) {
    throw new Error("No se encontró el token de autenticación.");
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/a/api/asignatura-profesor`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(profesor)
    }
  );

  if (!response.ok) {
    // Intentar parsear la respuesta como JSON para obtener el error
    let errorResponse: ApiResponse;
    try {
      errorResponse = await response.json();
    } catch {
      throw new Error("Error al obtener las asignaturas, intente nuevamente.");
    }

    if (
      typeof errorResponse.success === 'boolean' &&
      typeof errorResponse.message === 'string'
    ) {
      throw new Error("Error al obtener las asignaturas. " + errorResponse.message);
    } else {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
  }

  // Retorna las asignaturas en caso de éxito
  const asignaturas: Asignatura[] = await response.json();
  return asignaturas;
};

export const deleteAsignatura = async (id: string): Promise<void> => {
  const token = useAuthStore.getState().token;
  if (!token) {
    throw new Error('No se encontró el token de autenticación.');
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/a/api/asignatura/${id}`,
    {
      method: 'DELETE',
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
      throw new Error('Error al eliminar la asignatura, intente nuevamente.');
    }

    if (
      typeof errorResponse.success === 'boolean' &&
      typeof errorResponse.message === 'string'
    ) {
      throw new Error('Error al eliminar la asignatura. ' + errorResponse.message);
    } else {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
  }
};

export const updateAsignatura = async (formData: Asignatura): Promise<void> => {
  const token = useAuthStore.getState().token;
  if (!token) {
    throw new Error('No se encontró el token de autenticación.');
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/a/api/asignatura?id=${formData.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    }
  );

  if (!response.ok) {
    // Intentar parsear la respuesta como JSON
    let errorResponse: ApiResponse;
    try {
      errorResponse = await response.json();
    } catch {
      throw new Error('Error al actualizar la asignatura, intente nuevamente.');
    }

    if (
      typeof errorResponse.success === 'boolean' &&
      typeof errorResponse.message === 'string'
    ) {
      throw new Error('Error al actualizar la asignatura. ' + errorResponse.message);
    } else {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
  }
};
