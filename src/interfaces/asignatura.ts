import { Alumno } from "./alumno";
import { Profesor } from "./profesor";

export interface Asignatura {
    id?: string;
    codigo: string;
    seccion: number;
    nombreDeCurso: string;
    periodoAcademico: string;
    planEstudios: string;
    programa: string;
    especialidad: string;
    profesor: Profesor;
    alumnos: Alumno[];
    grupos?: Alumno[][];
    creditos: number;
    calificaciones: { [key: string]: number };
    informesFinales: { [key: string]: string };
}
