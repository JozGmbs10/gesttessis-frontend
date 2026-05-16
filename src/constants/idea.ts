import { IdeaCreacion, IdeaUsada } from "../interfaces/idea";

export const defaultIdeaUsada: IdeaUsada = {
    _id_separada: "",
    nombre_actual: "",
    objetivo_actual: "",
    codigo_autor_actual: [],
    codigo_asignatura: "",
    seccion: "1",
    codigo_profesor: "",
    reporte_final: "",
};

export const defaultIdeaCreacion: IdeaCreacion = {
    nombre: '',
    estado: 'Pendiente',
    objetivo: '',
    codigos_autores: [],
    codigo_profesor: '',
    categorias: [],
    subcategorias: [],
    codigo_asignatura: '',
    seccion: '',
    impacto_social: ''
};