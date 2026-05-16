import { TableStyles } from "react-data-table-component";

// Estilos para DataTable
export const customStyles: TableStyles = {
    table: {
        style: {
            borderRadius: '0.5rem 0.5rem 0 0',
            overflow: 'hidden',
        },
    },
    headCells: {
        style: {
            backgroundColor: 'var(--table-header-color)',
            color: 'white',
            fontSize: '0.9rem',
            // borderRight: '1px solid rgba(255, 255, 255, 0.1)',
        },
    },
    cells: {
        style: {
            // borderRight: '1px solid rgba(0, 0, 0, 0.1)',
            fontSize: '0.85rem',
            backgroundColor: 'var(--onSurface-color)',
        },
    },
    pagination: {
        style: {
            borderTop: '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: '0 0 0.5rem 0.5rem',
            overflow: 'hidden',
        },
    },
};

export const paginationComponentOptions = {
    rowsPerPageText: 'Filas por página:',
    rangeSeparatorText: 'de',
    selectAllRowsItem: false,
    selectAllRowsItemText: 'Todos',
};