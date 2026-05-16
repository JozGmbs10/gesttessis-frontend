import { VALIDATION_PATTERNS } from "./regex";

/**
 * Valida el campo según el patrón correspondiente.
 * @param field - Nombre del campo a validar.
 * @param value - Valor ingresado.
 */
export const validateAlumnoField = (field: string, value: string) => {
    let error = "";

    switch (field) {
        case "alumno.nombre":
        case "alumno.apellido":
        case "alumno.correoInstitucional":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            }
            break;
        case "alumno.codigo":
            if (value.trim() === "") {
                error = "Este campo es obligatorio.";
            } else if (!VALIDATION_PATTERNS.CODIGO_ALUMNO.test(value)) {
                error = "El código debe tener 8 dígitos.";
            }
            break;
        case "alumno.celular":
            if (value && !VALIDATION_PATTERNS.TELEFONO.test(value)) {
                error = "El teléfono debe tener 9 dígitos.";
            }
            break;
        case "alumno.correoPersonal":
            if (value && !VALIDATION_PATTERNS.EMAIL.test(value)) {
                error = "El correo electrónico no es válido.";
            }
            break;
        default:
            break;
    }

    return error;
};