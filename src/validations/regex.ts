// Expresión regular para validar codigo de profesor
export const CODIGO_PROFESOR_REGEX = /^[a-zA-Z0-9]{6}$/;

// Constantes para la validación
export const VALIDATION_PATTERNS = {
    CODIGO_ASIGNATURA: /^[0-9]{8}$/,
    CODIGO_PROFESOR: /^[a-zA-Z0-9]{6}$/,
    CODIGO_ALUMNO: /^[0-9]{8}$/,    // Expresión regular para validar codigo de alumno
    TELEFONO: /^[0-9]{9}$/,
    EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    CORREO_INSTITU: /^[a-zA-Z0-9._-]+@unmsm.edu.pe$/,   // Expresión regular para validar correo institucional
    PERIODO_ACADEMICO: /^\d{4}-\d{1,2}$/,
};