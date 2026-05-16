import { useState, useEffect } from "react";

const breakpoints = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	'2xl': 1536,
};

const useColumnVisibility = (columns: any[]) => {
	const [windowWidth, setWindowWidth] = useState(window.innerWidth);

	// Actualiza el tamaño de la ventana cuando el usuario redimensiona
	useEffect(() => {
		const handleResize = () => setWindowWidth(window.innerWidth);
		window.addEventListener('resize', handleResize);

		return () => window.removeEventListener('resize', handleResize);
	}, []);

	// Función para verificar la visibilidad de las columnas
	const checkVisibility = (column: any) => {
		if (!column.hideAt) return true; // Si no tiene "hideAt", la columna es visible
		if (typeof column.hideAt === 'string' && breakpoints[column.hideAt as keyof typeof breakpoints] > windowWidth) {
			return false; // Si la breakpoint es mayor que el ancho de la ventana, oculta la columna
		}
		return true;
	};

	// Filtra las columnas según las breakpoints
	const visibleColumns = columns.filter((column) => checkVisibility(column));

	return visibleColumns;
};

export default useColumnVisibility;
