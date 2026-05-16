import DataTable from "react-data-table-component";
import { useMediaQuery } from "react-responsive";
import { capitalizeFirstLetter } from "../../utils/stringUtils";
import { customStyles, paginationComponentOptions } from "../../utils/dataTableStyles";
import useResponsiveColumns from "../../hooks/useResponsiveColumns";
import NoDataMessage from "../Atoms/reactDataTableComponent/noDataMessage";
import Loader from "../Atoms/Loader";
import IconView from "../../img/icon-view.svg?react";
import { useMemo } from "react";
import { Negociaciones } from "../../interfaces/negociaciones";
import { getEstadoColor } from "../../utils/allUtils";

interface VerNegociacionesTableProps {
  data: Negociaciones[];
  isLoading: boolean;
  isUserIntermediario: boolean;
  onVerUsuario: (row: string) => void;
}

const VerNegociacionesTable: React.FC<VerNegociacionesTableProps> = ({ data, isLoading, isUserIntermediario, onVerUsuario }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  // Definición de columnas para la tabla de negociaciones
  const columns = useMemo(
    () => [
      {
        name: 'Código de Negociación',
        selector: (row: Negociaciones) => row.codigo || "Información no disponible",
        sortable: true,
      },
      {
        name: 'Código de Tesis',
        selector: (row: Negociaciones) => row.codigoTesis,
        sortable: true,
        hideAt: "lg",
      },
      {
        name: isUserIntermediario ? 'Negociante' : 'Intermediario',
        cell: (row: Negociaciones) => {
          const codigo = isUserIntermediario
            ? row.codigoAgenteExterno || "Información no disponible"
            : row.codigoIntermediario || "Información no disponible";

          const showButton = row.codigoAgenteExterno || row.codigoIntermediario;
          const showText = codigo !== "Información no disponible";
          return (
            <div className="flex flex-row justify-between w-full items-center">
              {codigo}
              {showButton && showText && (
                <button
                  className="btn btn-square btn-square-layer text-blue-500 hover:my-btn-edit"
                  onClick={() => onVerUsuario(isUserIntermediario ? row.codigoAgenteExterno : row.codigoIntermediario)}
                >
                  <IconView />
                </button>
              )}
            </div>
          );
        },
        hideAt: "lg",
      },
      {
        name: 'Fecha de Emisión',
        width: '12rem',
        selector: (row: Negociaciones) => row.fechaRegistroNegociacion || "Información no disponible",
        sortable: true,
        hideAt: "lg",
      },
      {
        name: 'Estado',
        width: '8rem',
        selector: (row: Negociaciones) => row.estado,
        sortable: true,
        hideAt: "lg",
        cell: (row: Negociaciones) => {
          return (
            <div className='flex w-full justify-center items-center select-none'>
              <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center ${getEstadoColor(row.estado)}`}>
                {capitalizeFirstLetter(row.estado)}
              </div>
            </div>
          )
        }
      }
    ],
    [isMobile, isUserIntermediario]
  );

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
        progressComponent={<Loader />}
        expandableRows={isMobile}
        expandableRowsComponent={({ data }) => (
          <div className="flex flex-col gap-2 p-4 bg-gray-50 shadow-inner text-sm border-b-[1px]">
            <h3 className="flex justify-center items-center text-lg font-semibold">{data.codigo}</h3>
            <div className='flex w-full justify-center items-center select-none'>
              <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center ${getEstadoColor(data.estado)}`}>
                {capitalizeFirstLetter(data.estado)}
              </div>
            </div>
            <div className="text-gray-600">
              <p >Código de Tesis: {data.codigoTesis || 'N/A'}</p>
              <p >{isUserIntermediario ? 'Agente Externo' : 'Intermediario'}: {isUserIntermediario ? data.codigoAgenteExterno || 'N/A' : data.codigoIntermediario || 'N/A'}</p>
              <p >Fecha de emisión: {data.fechaRegistroNegociacion || 'N/A'}</p>
            </div>
            <div className="flex justify-center">
              {(data.codigoAgenteExterno || data.codigoIntermediario) && (
                <button className="btn my-btn-edit min-h-10 h-10" onClick={() => onVerUsuario(isUserIntermediario ? data.codigoAgenteExterno : data.codigoIntermediario)}>
                  Ver {isUserIntermediario ? 'Agente Externo' : 'Intermediario'}
                </button>
              )}
            </div>
          </div>
        )}
      />
    </div>
  );
};

export default VerNegociacionesTable;
