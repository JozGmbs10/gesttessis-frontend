import { Categoria, SubCategoria } from "../../../interfaces/categoria";
import IconDelete from "../../../img/delete_24dp.svg?react";
import IconEdit from '../../../img/edit_square.svg?react';
import { Loader } from "lucide-react";
import NoDataMessage from "../../../components/Atoms/reactDataTableComponent/noDataMessage";
import DataTable from "react-data-table-component";
import EditableCell from "../../../components/Atoms/reactDataTableComponent/editableCell";

export const paginationComponentOptions = {
  rowsPerPageText: 'Filas por página:',
  rangeSeparatorText: 'de',
  selectAllRowsItem: true,
  selectAllRowsItemText: 'Todos',
};

export const customStyles = {

};

interface CategoriaTableProps {
  categorias: Categoria[];
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: string) => void;
  customStyles: any;
  isLoading: boolean;
}

export function CategoriaTable({
  categorias,
  onEdit,
  onDelete,
  customStyles,
  isLoading
}: CategoriaTableProps) {
  const columns = [
    {
      name: 'Nombre',
      selector: (row: Categoria) => row.name,
      sortable: true,
      cell: (row: Categoria) => (
        <div className="my-2 text-sm">
          <div className="font-medium text-gray-700 md:text-inherit md:font-normal">{row.name}</div>
          <div className="text-gray-500 md:hidden mt-1 line-clamp-2">
            {row.subcategorias.map(sub => sub.name).join(", ") || 'Sin subcategorías'}
          </div>
        </div>
      ),
    },
    {
      name: 'Subcategorías',
      selector: (row: Categoria) => row.subcategorias.map(sub => sub.name).join(", ") || 'N/A',
      width: '60%',
      hide: 768,
      cell: (row: Categoria) => (
        <div className="line-clamp-2 my-3">
          {row.subcategorias.map(sub => sub.name).join(", ") || 'N/A'}
        </div>
      ),
    },
    {
      name: 'Acciones',
      width: '9rem',
      cell: (row: Categoria) => (
        <div className="w-full flex justify-between">
          <button
            className="btn btn-square btn-square-layer text-blue-500 hover:my-btn-edit"
            onClick={() => onEdit(row)}
          >
            <IconEdit />
          </button>
          <button
            className="btn btn-square btn-square-layer text-red-500 hover:my-btn-delete"
            onClick={() => onDelete(row._id)}
          >
            <IconDelete />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={categorias}
      customStyles={customStyles}
      persistTableHead={true}
      noDataComponent={<NoDataMessage />}
      pagination
      paginationComponentOptions={paginationComponentOptions}
      progressPending={isLoading}
      progressComponent={<Loader />}
    />
  );
}

interface SubcategoriaTableProps {
  subcategorias: SubCategoria[];
  onUpdate: (id: string, name: string) => void;
  onRemove: (id: string) => void;
  customStyles: any;
}

export function SubcategoriaTable({
  subcategorias,
  onUpdate,
  onRemove,
  customStyles
}: SubcategoriaTableProps) {
  const columns = [
    {
      name: 'Nombre',
      selector: (row: SubCategoria) => row.name,
      cell: (row: SubCategoria) => (
        <div className="flex w-full items-center gap-4">
          <button
            type="button"
            className="btn btn-square btn-square-layer text-red-500 hover:my-btn-delete"
            onClick={() => onRemove(row._id)}
          >
            <IconDelete />
          </button>
          <EditableCell
            value={row.name}
            onChange={(newValue: any) => onUpdate(row._id, newValue)}
          />
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={subcategorias}
      customStyles={customStyles}
      noDataComponent={<NoDataMessage />}
      pagination
      paginationComponentOptions={paginationComponentOptions}
      keyField="_id"
    />
  );
}
