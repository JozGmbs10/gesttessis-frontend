export interface Categoria {
    _id: string;
    name: string;
    subcategorias: SubCategoria[];
}

export interface SubCategoria {
    _id: string;
    name: string;
}

export interface SubcategoryChange {
    type: 'add' | 'remove' | 'update';
    oldName?: string;
    newName?: string;
}