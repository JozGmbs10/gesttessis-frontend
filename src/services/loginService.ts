export const login = async (payload: { nombreUsuario: string, contraseña: string}) => {
    try {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/u/api/auth/login`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            }
        );

        if (!response.ok) {
            let errorResponse;
            try {
                errorResponse = await response.json();
            } catch {
                return { success: false, message: "Error en el servidor. Intente más tarde.", status: response.status };
            }

            return { success: false, message: errorResponse.message || `Error ${response.status}: ${response.statusText}`, status: response.status };
        }

        const result = await response.json();
        return { success: true, token: result.token };
    } catch (error) {
        return { success: false, message: "Error de conexión con el servidor.", status: 500 };
    }
};