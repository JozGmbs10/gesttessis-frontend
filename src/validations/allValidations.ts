import { VALIDATION_PATTERNS, CODIGO_PROFESOR_REGEX } from "./regex";

// Permite solo números entre 0 y 9
export const isNumeric = (char: string): boolean => {
    return /^[0-9]$/.test(char);
};

// Permite solo letras alfabéticas (mayúsculas y minúsculas)
export const isAlphabetic = (char: string): boolean => {
    return /^[A-Za-z]$/.test(char);
};

// Permite caracteres alfanuméricos (letras y números)
export const isAlphanumeric = (char: string): boolean => {
    return /^[A-Za-z0-9]$/.test(char);
};

// Función para escapar caracteres especiales en expresiones regulares
export const escapeRegExp = (string: string) =>
    string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');


export function validateAsignaturaCodigo(codigo: string): boolean {
    return VALIDATION_PATTERNS.CODIGO_ASIGNATURA.test(codigo);
}

export function validateProfesorCodigo(codigo: string): boolean {
    return CODIGO_PROFESOR_REGEX.test(codigo);
}

export function validateAlumnoCodigo(codigo: string): boolean {
    return VALIDATION_PATTERNS.CODIGO_ALUMNO.test(codigo);
}