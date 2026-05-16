export interface Tesis {
	id: string;
	codigo: string;
	titulo: string;
	resumen: string;
	objetivo: string;
	aporteSocial: string;
	estado: string;
	gradoAvance: number;
	problema: string;
	tecnologias: string[];
	categoria: string;
	subCategoria: string[];
	urlImg: string;
	idIdeaSeparada: string | null;
	codigoIdea: string[];
	uri: string;
	palabrasClave: string[];
	codigoAsignaturas: {
		[key: string]: number;
	}[];
	codigoAutores: string[];
	calificacion: number;
	fechaSustentacion: string;
	fechaPublicacion: string;
	fechaRegistro: string;
	fechaInicioProcesoSelectivo: string;
	profesores: string[];
}

export interface TesisRanking {
	id: string;
	codigo: string;
	titulo: string;
	resumen: string;
	codigoAutores: string[];
	profesores: string[];
	categoria: string;
	subCategoria: string[];
	estado: string;
	autoresNombres?: string[];
	asesoresNombres?: string[];
	fechaPublicacion: string;
	puntaje: string;
	posicion?: string;
}

export type TesisViewDocument = Pick<Tesis,
	'id' |
	'codigo' |
	'titulo' |
	'resumen' |
	'objetivo' |
	'aporteSocial' |
	'codigoAutores' |
	'palabrasClave' |
	'uri' |
	'categoria' |
	'subCategoria' |
	'tecnologias' |
	'estado' |
	'problema'
>;

export type TesisPublicacion = Pick<Tesis,
	'id' |
	'codigo' |
	'titulo' |
	'resumen' |
	'estado' |
	'codigoAutores' |
	'profesores' |
	'categoria' |
	'subCategoria' |
	'fechaPublicacion'
>;