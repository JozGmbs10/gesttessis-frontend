import { capitalizeFirstLetter } from "./stringUtils";

export const getEstadoColor = (estado: string) => {
    const estadoDisplay = capitalizeFirstLetter(estado);
    switch (estadoDisplay) {
        case 'En progreso':
        case 'Seleccionado':
        case 'Separada':
            return 'bg-yellow-100 text-yellow-800';
        case 'Activo':
        case 'Aprobada':
            return 'bg-green-100 text-green-800';
        case 'Espera':
            return 'bg-blue-100 text-blue-800';
        case 'Usada':
            return 'bg-purple-100 text-purple-800';
        // case 'Separada':
        //     return 'bg-zinc-200 text-zinc-800';
        default:
            return 'bg-slate-200 text-slate-800';
    }
};