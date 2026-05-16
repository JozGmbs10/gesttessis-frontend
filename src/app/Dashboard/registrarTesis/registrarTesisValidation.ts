
const expresiones = {
    codigoTesis: /^TES\d{5}$/,
    codigoAlumno: /^[0-9]{8}$/,
    codigoProfesor: /^[0-9]{8}$/,
}

interface FormData {
    titulo: string;
    resumen: string;
    objetivo: string;
    aporteSocial: string;
    estado: string;
    gradoAvance: number;
    categoria: string;
    subCategoria: string[];
    estaImplementada: number;
    urlImg: string;
    codigoIdea: string[];
    uri: string;
    problema: string;
    tecnologias: string[];
    profesores: string[];
    palabrasClave: string[];
    codigoAsignaturas: { codigo: string; seccion: number }[];
    codigoAutores: string[];
    calificacion: number;
    fechaSustentacion: string;
    fechaPublicacion: string;
    fechaInicioProcesoSelectivo: string;
}

export function validateForm(formData: FormData): boolean {

    // Obtener todas las entradas clave-valor del objeto formData.
    const entries = Object.entries(formData);
    let flag = true;

    // Iterar sobre cada entrada.
    for (const [key, value] of entries) {
        // Verificar si el valor está vacío.
        console.log(key)
        console.log(value)
        if (typeof value === 'string' && value.trim() === "") {
            if (key == "contraseña") {
                document.getElementById("id-caja")?.classList.add("campoIncorrecto");
            } else {
                document.getElementById(key)?.classList.add("campoIncorrecto");
            }
            flag = false;
        } else {
            document.getElementById(key)?.classList.remove("campoIncorrecto");
        }
    }
    return flag;
}

export function validateInputs(formData: FormData): boolean {
    if (!formData.titulo || !formData.resumen || !formData.objetivo || !formData.estado) {
        return false;
    }

    if (formData.codigoAsignaturas.length === 0) {
        return false;
    }

    if (formData.codigoIdea.length === 0) {
        return false;
    }

    if (formData.codigoAutores.length === 0) {
        return false;
    }

    if (formData.profesores.length === 0) {
        return false;
    }

    for (const codigo of formData.codigoAutores) {
        if (!expresiones.codigoAlumno.test(codigo)) {
            return false;
        }
    }

    for (const codigo of formData.profesores) {
        if (!expresiones.codigoProfesor.test(codigo)) {
            return false;
        }
    }

    return true;
}

