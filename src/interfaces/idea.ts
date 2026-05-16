export interface Idea {
	_id: string;
	codigo: string;
	nombre: string;
	estado: string;
	objetivo: string;
	codigos_autores: string[];
	codigo_profesor: string;
	categorias: string[];
	subcategorias: string[];
	fechaRegistro: string;
	codigo_asignatura: string;
	seccion: string;
	impacto_social: string;
	palabras: string[];
	puntaje?: string;
	posicion?: string;
}

export interface IdeaRanking {
	_id: string;
	codigo: string;
	nombre: string;
	categorias: string[];
	subcategorias: string[];
	estado: string;
	puntaje: string;
	posicion?: string;
}

export interface IdeasValidadas {
	_id: string;
	codigo_profesor: string;
	fecha_validacion?: string;
	_id_registrada?: string;
}

export type IdeaPublicacion = Omit<Idea,
	"codigo_asignatura" |
	"seccion" |
	"impacto_social" |
	"palabras"
>;

export type IdeaPendiente = Omit<Idea,
	"objetivo" |
	"categorias" |
	"subcategorias" |
	"codigo_asignatura" |
	"seccion" |
	"impacto_social" |
	"palabras"
>;

export type IdeaCreacion = Pick<Idea, 
    "nombre" |
    "estado" |
    "objetivo" |
    "codigos_autores" |
    "codigo_profesor" |
    "categorias" |
    "subcategorias" |
    "codigo_asignatura" |
    "seccion" |
    "impacto_social"
>;

export interface IdeaUsada {
	_id_separada: string;
	nombre_actual: string;
	objetivo_actual: string;
	codigo_autor_actual: string[];
	codigo_asignatura: string;
	seccion: string;
	codigo_profesor: string;
	reporte_final: string;
}

interface Reservacion {
    _id: string;
    _id_validada: string;
    codigo_alumno_separador: string;
    fecha_separacion: string;
}

export interface IdeaSeparada {
    codigo: string;
    reservacion: Reservacion;
}