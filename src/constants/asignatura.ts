import { Asignatura } from "../interfaces/asignatura";
import { defaultProfesor } from "./profesor";

export const defaultAsignatura: Asignatura = {
    codigo: '',
    seccion: 1,
    nombreDeCurso: '',
    periodoAcademico: '',
    planEstudios: '',
    programa: '',
    especialidad: '',
    profesor: defaultProfesor,
    alumnos: [],
    creditos: 1,
    calificaciones: {},
    informesFinales: {},
};