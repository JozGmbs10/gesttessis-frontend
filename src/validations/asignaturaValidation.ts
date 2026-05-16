import { VALIDATION_PATTERNS } from "./regex";

/**
 * Valida el campo especificado utilizando patrones predefinidos y actualiza el estado de errores.
 * @param field Nombre del campo a validar.
 * @param value Valor actual del campo.
 */
export const validateAsignaturaField = (field: string, value: string) => {
    let error = "";

    switch (field) {
        case "codigo":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            } else if (!VALIDATION_PATTERNS.CODIGO_ASIGNATURA.test(value)) {
                error = "El código debe tener 8 dígitos.";
            }
            break;
        case "nombreDeCurso":
        case "seccion":
        case "creditos":
        case "planEstudios":
        case "profesor.nombre":
        case "profesor.apellido":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            }
            break;
        case "periodoAcademico":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            } else if (!VALIDATION_PATTERNS.PERIODO_ACADEMICO.test(value)) {
                error = "Formato incorrecto. Ejemplo: 2024-1";
            }
            break;
        case "profesor.codigo":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            } else if (!VALIDATION_PATTERNS.CODIGO_PROFESOR.test(value)) {
                error = "El código debe tener 6 caracteres alfanuméricos.";
            }
            break;
        case "profesor.telefono":
            if (value && !VALIDATION_PATTERNS.TELEFONO.test(value)) {
                error = "El teléfono debe tener 9 dígitos.";
            }
            break;
        case "profesor.correoPersonal":
            if (value && !VALIDATION_PATTERNS.EMAIL.test(value)) {
                error = "El correo electrónico no es válido.";
            }
            break;
        default:
            break;
    }

    return error;
};