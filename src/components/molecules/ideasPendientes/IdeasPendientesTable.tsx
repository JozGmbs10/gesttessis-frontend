import DataTable from "react-data-table-component";
import { useMediaQuery } from "react-responsive";
import IconEdit from '../../../img/edit_square.svg?react';
import { capitalizeFirstLetterOfEachWord } from "../../../utils/stringUtils";
import { customStyles, paginationComponentOptions } from "../../../utils/dataTableStyles";
import useResponsiveColumns from "../../../hooks/useResponsiveColumns";
import NoDataMessage from "../../Atoms/reactDataTableComponent/noDataMessage";
import Loader from "../../Atoms/Loader";
import { IdeaPendiente } from "../../../interfaces/idea";
import { useMemo } from "react";

interface AsignaturaTableProps {
  data: IdeaPendiente[];
  isLoading: boolean;
  onUpdateStateOpen: (row: IdeaPendiente) => void;
}

const IdeasPendientesTable: React.FC<AsignaturaTableProps> = ({ data, isLoading, onUpdateStateOpen }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Definición de columnas para la tabla de ideas pendientes
  const columns = useMemo(
    () => [
      {
        name: 'Código',
        width: '8rem',
        selector: (row: IdeaPendiente) => row.codigo,
        sortable: true,
        hideAt: "md",
      },
      {
        name: 'Nombre',
        selector: (row: IdeaPendiente) => row.nombre,
        sortable: true,
        cell: (row: IdeaPendiente) => (
          <p className='line-clamp-2'>{row.nombre}</p>
        ),
      },
      {
        name: 'Autores',
        width: '20%',
        selector: (row: IdeaPendiente) => row.codigos_autores.join(", "),
        hideAt: "md",
      },
      {
        name: 'Profesor',
        width: '8rem',
        selector: (row: IdeaPendiente) => row.codigo_profesor,
        hideAt: "md",
      },
      {
        name: 'Acciones',
        width: '6rem',
        hideAt: "md",
        cell: (row: IdeaPendiente) => (
          <div className="w-full flex justify-center ">
            <button className="btn btn-square btn-square-layer text-blue-500 hover:my-btn-edit" onClick={() => onUpdateStateOpen(row)} >
              <IconEdit />
            </button>
          </div>
        ),
      }
    ], [isMobile]);

  // Ajusta las columnas según la resolución de pantalla
  const rcColumns = useResponsiveColumns(columns);

  return (
    <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
      <DataTable
        columns={rcColumns}
        data={data}
        customStyles={customStyles}
        persistTableHead
        noDataComponent={<NoDataMessage />}
        pagination
        paginationComponentOptions={paginationComponentOptions}
        progressPending={isLoading}
        progressComponent={<Loader></Loader>}
        expandableRows={isMobile}
        expandableRowsComponent={({ data }) => (
          <div className="flex flex-col gap-2 p-4 bg-gray-50 shadow-inner text-sm border-b-[1px]">
            <h3 className="flex justify-center items-center text-base font-semibold text-center">{capitalizeFirstLetterOfEachWord(data.nombre)}</h3>
            <div className='flex w-full justify-center items-center select-none'>
              <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center bg-green-100 text-green-800`}>
                {data.codigo}
              </div>
            </div>
            <div className="text-gray-500">
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Autores:</p>
                <p >{data.codigos_autores}</p>
              </div>
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Profesor:</p>
                <p >{data.codigo_profesor}</p>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <button className="btn my-btn-edit" onClick={() => onUpdateStateOpen(data)} >
                <IconEdit className="text-white" />Cambiar estado
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default IdeasPendientesTable;
