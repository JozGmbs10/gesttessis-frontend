// Capitaliza la primera letra de un string
export const capitalizeFirstLetter = (str: string | null | undefined) => {
    if (str == null) {
        return 'N/A';
    }
    return (str).charAt(0).toUpperCase() + (str).slice(1).toLowerCase();
};

// Capitaliza la primera letra de cada palabra
export const capitalizeFirstLetterOfEachWord = (str: string | null | undefined) => {
    if (str == null) {
        return 'N/A';
    }

    return str
        .split(' ') // Separa las palabras por espacio
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitaliza cada palabra
        .join(' '); // Vuelve a unir las palabras con espacio
};

// Convierte una cadena a minúsculas
export const toLowerCase = (str: string) => {
    return (str ?? '').toLowerCase();
};

// Convierte una cadena a mayúsculas
export const toUpperCase = (str: string) => {
    return (str ?? '').toUpperCase();
};