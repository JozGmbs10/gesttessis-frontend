export interface Intermediario {
    usuario_id: string;
    nombreUsuario: string;
    estado: string;
    rol: string;
    nombre: string;
    apellido: string;
    codigo: string;
    organizacion: string;
    correo: string;
    contacto: string;
}

export interface AgenteExterno {
    usuario_id: string;
    nombreUsuario: string;
    contraseña: string;
    estado: string;
    rol: string;
    nombre: string;
    codigo: string;
    necesidad: string;
    organizacion: string;
    contacto: string;
}