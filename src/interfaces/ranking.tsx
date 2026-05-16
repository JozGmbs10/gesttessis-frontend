import { Alumno } from "./alumno";

export interface Asignatura {
    codigo: string;
    nombreDeCurso: string;
    seccion: number;
    alumnos: Alumno[];
}
export interface Ideas {
    codigo: string;
    nombre: string;
    estado: string;
}

export interface Categoria {
    _id: string;
    name: string;
    subcategorias: SubCategoria[];
}

export interface SubCategoria {
    _id: string;
    name: string;
}

export interface FormData {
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
    tecnologias: string;
    profesores: string;
    palabrasClave: string;
    codigoAsignaturas: { codigo: string; seccion: number }[];
    codigoAutores: string[];
    calificacion: number;
    fechaSustentacion: string;
    fechaPublicacion: string;
    fechaInicioProcesoSelectivo: string;
}

export interface FormData {
    titulo: string;
    objetivo: string;
    problema: string;
    aporteSocial: string;
    estado: string;
    gradoAvance: number;
    categoria: string;
    subCategoria: string[];
    estaImplementada: number;
    urlImg: string;
    codigoIdea: string[];
    uri: string;
    tecnologias: string;
    palabrasClave: string;
    resumen: string;
    fechaSustentacion: string;
    fechaPublicacion: string;
    fechaInicioProcesoSelectivo: string;
}
export interface Curso {
    codigo: string;
    nombre: string;
}

export type ValuePiece = Date | null;
export type Value = ValuePiece | [ValuePiece, ValuePiece];