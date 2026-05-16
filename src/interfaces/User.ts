export interface Usuario {
	id: string;
	nombreUsuario: string;
	estado: boolean;
	rol: string;
	foto?: string;
}

export interface AgenteExterno {
	rol: string;
	nombreUsuario: string;
	contraseña: string;
	nombre: string;
	necesidad: string;
	contacto: string;
	codigo: string;
	organizacion: string;
	correo: string;
}