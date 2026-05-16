import { VALIDATION_PATTERNS } from "./regex";

/**
 * Valida el campo especificado utilizando patrones predefinidos y actualiza el estado de errores.
 * @param field Nombre del campo a validar.
 * @param value Valor actual del campo.
 */
export const validateSeguimientoIdeaField = (field: string, value: string | string[]) => {
    let error = "";

    switch (field) {
        case "codigo_autor_actual":
            if (Array.isArray(value)) {
                // Si no hay códigos
                if (value.length === 0) {
                    error = "Debe ingresar al menos un código de autor.";
                } else {
                    const codigosInvalidos = value.filter(
                        codigo => !VALIDATION_PATTERNS.CODIGO_ALUMNO.test(codigo)
                    );

                    if (codigosInvalidos.length > 0) {
                        error = "Todos los códigos de autor deben tener 8 dígitos.";
                    }
                }
            } else {
                if (value.trim() === "") {
                    error = "Este campo es obligatorio.";
                } else if (!VALIDATION_PATTERNS.CODIGO_ALUMNO.test(value)) {
                    error = "El código debe tener 8 dígitos.";
                }
            }
            break;
        case "seccion":
            if (typeof value === "string" && value.trim() === "") {
                error = "Este campo es obligatorio.";
            }
            break;
        case "codigo_asignatura":
            if (typeof value === "string") {
                if (value.trim() === "") {
                    error = "Este campo es obligatorio.";
                } else if (!VALIDATION_PATTERNS.CODIGO_ASIGNATURA.test(value)) {
                    error = "El código debe tener 8 dígitos.";
                }
            }
            break;
        case "codigo_profesor":
            if (typeof value === "string") {
                if (value.trim() === "") {
                    error = "Este campo es obligatorio.";
                } else if (!VALIDATION_PATTERNS.CODIGO_PROFESOR.test(value)) {
                    error = "El código debe tener 6 caracteres alfanuméricos.";
                }
            }
            break;
        default:
            break;
    }

    return error;
};