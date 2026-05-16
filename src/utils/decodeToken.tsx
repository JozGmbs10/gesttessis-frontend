import { jwtDecode } from 'jwt-decode';

export interface DecodedToken {
    exp: number;
    data: string;
}

interface ParsedData {
    usuario_id?: string;
    nombre?: string;
    apellido?: string;
    codigo?: string;
    telefono?: string;
    correo?: string;
    nombreUsuario?: string;
    estado?: string;
    rol?: string;
    administrador?: number;
    correoInstitucional?: string;
    correoPersonal?: string;
    celular?: string;
}

export interface User {
    id: string;
    username?: string;
    nombre: string;
    apellido: string;
    nombreUsuario: string;
    codigo: string;
    telefono: string;
    correo: string;
    estado: string;
    profilePicture: string;
    userType: number;
    role: string;
    correoInstitucional?: string;
    correoPersonal?: string;
    celular?: string;
    imageUrl?: string
}

export interface User2 {
    id: string;
    nombre: string;
    apellido: string;
    codigo: string;
}


// Función para decodificar y parsear la data
const parseUserDataFromToken = (token: string): ParsedData => {
    const decoded = jwtDecode<DecodedToken>(token);
    const parsedData: ParsedData = typeof decoded.data === 'string'
        ? JSON.parse(decoded.data)
        : decoded.data;
    return parsedData;
};

export const decodeToken = (token: string): User => {
    const userData = parseUserDataFromToken(token);
    return {
        id: userData?.usuario_id || '',
        nombre: userData?.nombre || '',
        apellido: userData?.apellido || '',
        codigo: userData?.codigo || '',
        telefono: userData?.telefono || '',
        correo: userData?.correo || '',
        nombreUsuario: userData?.nombreUsuario || '',
        estado: userData?.estado || '',
        profilePicture: "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png",
        role: userData?.rol || 'Alumno',
        userType: userData?.administrador === 1 ? 1 : 0,
        correoInstitucional: userData?.correoInstitucional || '',
        correoPersonal: userData?.correoPersonal || '',
        celular: userData?.celular || '',
    };
};

export const getUserForSubject = (token: string): User2 => {
    const userData = parseUserDataFromToken(token);
    return {
        id: userData?.usuario_id || '',
        nombre: userData?.nombre || '',
        apellido: userData?.apellido || '',
        codigo: userData?.codigo || '',
    };
};

// Función para obtener solo el código del usuario desde el token
export const getUserCodeFromToken = (token: string): string => {
    const userData = parseUserDataFromToken(token);
    return userData?.codigo || '';
};

// Función para obtener el tiempo de expiración del token
export const getTokenExpiration = (token: string): number => {
    const decodedToken = jwtDecode<DecodedToken>(token);
    return decodedToken.exp;
}