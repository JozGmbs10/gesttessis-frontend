export interface UserProfile {
    id: string;
    nombreUsuario: string;
    nombre?: string;
    apellido?: string;
    codigo?: string;
    role: string;
    estado: string;
    correo?: string;
    correoInstitucional?: string;
    correoPersonal?: string;
    celular?: string;
    telefono?: string;
  }