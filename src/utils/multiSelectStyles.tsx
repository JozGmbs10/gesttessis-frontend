import ArrowIcon from "../img/arrow-down-icon.svg?react";
import CloseIcon from "../img/close-icon.svg?react";

export const customStrings = {
    "allItemsAreSelected": "Todos los elementos seleccionados.",
    "clearSearch": "Borrar búsqueda",
    "clearSelected": "Borrar seleccionados",
    "noOptions": "Sin opciones",
    "search": "Buscar",
    "selectAll": "Seleccionar todo",
    "selectAllFiltered": "Seleccionar todo (filtrado)",
    "selectSomeItems": "Seleccionar...",
    "create": "Crear",
};

export const ArrowRenderer = ({ expanded }: { expanded: boolean }) => (
    <ArrowIcon
        className="w-5 h-5 text-[#777] transform transition duration-200 flex-shrink-0"
        style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
        }}
    />
);

export const ClearIcon = () => (
    <CloseIcon
        style={{
            color: "#777",
            width: "1.25rem",
        }}
    />
);
