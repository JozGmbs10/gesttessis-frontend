// Interfaz genérica para respuestas de la API
export interface ApiResponse<T = any> {
	success: boolean;
	message: string;
	data?: T;
}