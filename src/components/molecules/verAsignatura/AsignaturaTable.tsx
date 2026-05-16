import DataTable from "react-data-table-component";
import { Asignatura } from "../../../interfaces/asignatura";
import { useMediaQuery } from "react-responsive";
import IconEdit from '../../../img/edit_square.svg?react';
import IconDelete from "../../../img/delete_24dp.svg?react";
import { capitalizeFirstLetterOfEachWord, toUpperCase } from "../../../utils/stringUtils";
import { customStyles, paginationComponentOptions } from "../../../utils/dataTableStyles";
import useResponsiveColumns from "../../../hooks/useResponsiveColumns";
import NoDataMessage from "../../Atoms/reactDataTableComponent/noDataMessage";
import Loader from "../../Atoms/Loader";
import toast from "react-hot-toast";

interface AsignaturaTableProps {
  data: Asignatura[];
  isLoading: boolean;
  onEdit: (row: Asignatura) => void;
  onDelete: (id: string, nombreDeCurso: string) => void;
}

const AsignaturaTable: React.FC<AsignaturaTableProps> = ({ data, isLoading, onEdit, onDelete }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const handleDelete = (data: Asignatura) => {
    if (data.id) {
      onDelete(data.id, data.nombreDeCurso);
    } else {
      toast.error('La asignatura no está disponible.');
    }
  };

  // Definición de columnas para la tabla de asignaturas
  const columns = [
    {
      name: 'Código',
      width: '7rem',
      selector: (row: Asignatura) => row.codigo,
      sortable: true,
      hideAt: "md",
    },
    {
      name: 'Nombre del curso',
      selector: (row: Asignatura) => row.nombreDeCurso.toLocaleUpperCase(),
      sortable: true,
      wrap: true,
    },
    {
      name: 'Sección',
      width: '6rem',
      selector: (row: Asignatura) => row.seccion,
      hideAt: "md",
    },
    {
      name: 'Plan de estudios',
      width: '10rem',
      selector: (row: Asignatura) => row.planEstudios,
      hideAt: "md",
    },
    {
      name: 'Profesor',
      selector: (row: Asignatura) => `${capitalizeFirstLetterOfEachWord(row.profesor.nombre)} ${capitalizeFirstLetterOfEachWord(row.profesor.apellido)}`,
      hideAt: "lg",
    },
    {
      name: 'Alumnos',
      width: '6rem',
      selector: (row: Asignatura) => (row.alumnos ? row.alumnos.length : 0),
      hideAt: "lg",
    },
    {
      name: 'Acciones',
      width: '9rem',
      hideAt: "md",
      cell: (row: Asignatura) => (
        <div className="w-full flex justify-between ">
          <button className="btn btn-square btn-square-layer text-blue-500 hover:my-btn-edit" onClick={() => onEdit(row)} >
            <IconEdit />
          </button>
          <button className="btn btn-square btn-square-layer text-red-500 hover:my-btn-delete" onClick={() => handleDelete(row)} >
            <IconDelete className="" />
          </button>
        </div>
      ),
    },
  ];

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
            <h3 className="flex justify-center items-center text-base font-semibold text-center">{toUpperCase(data.nombreDeCurso)}</h3>
            <div className='flex w-full justify-center items-center select-none'>
              <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center bg-green-100 text-green-800`}>
                {data.codigo}
              </div>
            </div>
            <div className="text-gray-500">
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Sección:</p>
                <p >{data.seccion}</p>
              </div>
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Profesor:</p>
                <p >{capitalizeFirstLetterOfEachWord(data.profesor.nombre)} {capitalizeFirstLetterOfEachWord(data.profesor.apellido)} </p>
              </div>
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Alumnos:</p>
                <p >{data.alumnos.length}</p>
              </div>
              <div className="flex items-end gap-1">
                <p className="font-medium text-gray-700">Plan de Estudio:</p>
                <p >{data.planEstudios}</p>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              <button className="btn my-btn-edit" onClick={() => onEdit(data)} >
                <IconEdit className="text-white" />Editar
              </button>
              <button className="btn my-btn-delete" onClick={() => handleDelete(data)} >
                <IconDelete className="text-white" />Eliminar
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default AsignaturaTable;
