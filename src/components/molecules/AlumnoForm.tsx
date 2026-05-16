import { Alumno } from "../../interfaces/alumno";
import Input from "../Atoms/Input";
import student from "../../img/student.png";
import InputSufijo from "../Atoms/InputSufijo";
import DataTable from "react-data-table-component";
import { customStyles, paginationComponentOptions } from "../../utils/dataTableStyles";
import NoDataMessage from "../Atoms/reactDataTableComponent/noDataMessage";
import { useMemo } from "react";
import useResponsiveColumns from "../../hooks/useResponsiveColumns";
import { capitalizeFirstLetterOfEachWord } from "../../utils/stringUtils";
import IconDelete from "../../img/delete_24dp.svg?react";
import addIcon from "../../img/add_24dp.svg";

interface AlumnoFormProps {
  alumno: Alumno;
  alumnos: Alumno[];
  errors: { [key: string]: string };
  isMobile: boolean;
  selectedRows: Alumno[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onCorreoInstitucionalChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAgregarAlumno: () => void;
  onEliminarSeleccionados: () => void;
  onSelectedRowsChange: (selected: Alumno[]) => void;
}

const AlumnoForm: React.FC<AlumnoFormProps> = ({
  alumno,
  alumnos,
  errors,
  isMobile,
  selectedRows,
  onChange,
  onBlur,
  onKeyPress,
  onCorreoInstitucionalChange,
  onAgregarAlumno,
  onEliminarSeleccionados,
  onSelectedRowsChange,
}) => {

  // Definición de columnas para la tabla de alumnos
  const columnsAlumnos = useMemo(
    () => [
      {
        name: 'Código',
        width: '7rem',
        selector: (row: Alumno) => row.codigo,
        sortable: true,
        hideAt: "md",
      },
      {
        name: 'Nombres',
        selector: (row: Alumno) => row.nombre,
        sortable: true,
        cell: (row: Alumno) => (
          <>
            {isMobile ? (
              <p>{capitalizeFirstLetterOfEachWord(row.nombre)} {capitalizeFirstLetterOfEachWord(row.apellido)} </p>

            ) : (
              <span>{row.nombre}</span>
            )}
          </>
        ),
      },
      {
        name: 'Apellidos',
        selector: (row: Alumno) => row.apellido,
        sortable: true,
        hideAt: "md",
      },
      {
        name: 'Correo institucional',
        selector: (row: Alumno) => row.correoInstitucional,
        hideAt: "md",
      },
      {
        name: 'Correo personal',
        selector: (row: Alumno) => row.correoPersonal,
        hideAt: "lg",
      },
      {
        name: 'Telefono',
        width: '7rem',
        selector: (row: Alumno) => row.celular,
        hideAt: "lg",
      },
      // {
      //     name: 'Egresado',
      //     width: '6rem',
      //     selector: (row: Alumno) => row.egresado,
      //     cell: (row: Alumno) => (
      //         <div className="flex justify-center w-full">
      //             <input id="alumno.egresado" type="checkbox" name="alumno.egresado" className="checkbox" checked={row.egresado} readOnly />
      //         </div>
      //     ),
      // },
    ],
    [isMobile]
  );

  // Ajuste de columnas según la resolución de pantalla
  const rcColumns = useResponsiveColumns(columnsAlumnos);

  return (
    <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
      <h3 className="flex items-center gap-2 text-xl font-bold text-black">
        <img src={student} alt="" /> Datos del alumno
      </h3>
      <div className="grid grid-cols-1 gap-y-10 w-full mx-auto
            md:grid md:grid-cols-2 md:gap-x-10
            lg:grid lg:grid-cols-3 lg:gap-x-10">
        <div className="w-full mx-auto">
          <label htmlFor="alumno.codigo">
            Código<span className="text-red-500"> *</span>
          </label>
          <Input
            id="alumno.codigo"
            name="alumno.codigo"
            type="text"
            inputMode="numeric"
            maxLength={8}
            className="mt-1"
            onChange={onChange}
            onKeyPress={onKeyPress}
            onBlur={onBlur}
            value={alumno.codigo}
            errorMessage={errors["alumno.codigo"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="alumno.nombre">
            Nombres<span className="text-red-500"> *</span>
          </label>
          <Input
            id="alumno.nombre"
            name="alumno.nombre"
            type="text"
            className="mt-1"
            onChange={onChange}
            onBlur={onBlur}
            value={alumno.nombre}
            errorMessage={errors["alumno.nombre"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="alumno.apellido">
            Apellidos<span className="text-red-500"> *</span>
          </label>
          <Input
            id="alumno.apellido"
            name="alumno.apellido"
            type="text"
            className="mt-1"
            onChange={onChange}
            onBlur={onBlur}
            value={alumno.apellido}
            errorMessage={errors["alumno.apellido"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="alumno.correoInstitucional">
            Correo institucional<span className="text-red-500"> *</span>
          </label>
          <InputSufijo
            id="alumno.correoInstitucional"
            name="correoInstitucional"
            type="text"
            sufijo="@unmsm.edu.pe"
            value={alumno.correoInstitucional}
            onChange={onCorreoInstitucionalChange}
            onBlur={onBlur}
            extraClasses="mt-1"
            errorMessage={errors["alumno.correoInstitucional"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="alumno.correoPersonal">Correo personal</label>
          <Input
            id="alumno.correoPersonal"
            name="alumno.correoPersonal"
            type="text"
            className="mt-1"
            onChange={onChange}
            onBlur={onBlur}
            value={alumno.correoPersonal}
            errorMessage={errors["alumno.correoPersonal"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="alumno.celular">Celular</label>
          <Input
            id="alumno.celular"
            name="alumno.celular"
            type="tel"
            maxLength={9}
            className="mt-1"
            onChange={onChange}
            onKeyPress={onKeyPress}
            onBlur={onBlur}
            value={alumno.celular}
            errorMessage={errors["alumno.celular"]}
          />
        </div>
        <div className='col-span-full w-full flex justify-between'>
          <label className="pr-4">Presiona el botón "+" para agregar el alumno a la lista inferior.</label>
          <div className="flex space-x-3 text-white">
            <button type="button" className="btn btn-square my-btn-delete" disabled={selectedRows.length === 0} onClick={onEliminarSeleccionados} >
              <IconDelete className="" />
            </button>
            <button type="button" className="btn btn-square my-btn-edit" onClick={onAgregarAlumno}>
              <img src={addIcon} alt="Agregar" />
            </button>
          </div>

        </div>
        <div className="col-span-full">
          <DataTable
            key={alumnos.length}
            columns={rcColumns}
            data={alumnos}
            customStyles={customStyles}
            persistTableHead
            selectableRows
            onSelectedRowsChange={({ selectedRows }) => onSelectedRowsChange(selectedRows)}
            noDataComponent={
              <NoDataMessage subTitulo="Puedes agregar nuevos registros desde el formulario superior." />
            }
            pagination
            paginationComponentOptions={paginationComponentOptions}
            expandableRows={isMobile}
            expandableRowsComponent={({ data }) => (
              <div className="flex flex-col gap-2 p-4 bg-gray-50 shadow-inner text-sm border-b-[1px]">
                <h3 className="flex justify-center items-center text-base font-semibold text-center">
                  {capitalizeFirstLetterOfEachWord(data.nombre)} {capitalizeFirstLetterOfEachWord(data.apellido)}
                </h3>
                <div className='flex w-full justify-center items-center select-none'>
                  <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center bg-green-100 text-green-800`}>
                    {data.codigo}
                  </div>
                </div>
                <div className="text-gray-500">
                  <div className="flex items-end gap-1">
                    <p className="font-medium text-gray-700">Correo Institucional:</p>
                    <p >{data.correoInstitucional || 'N/A'}</p>
                  </div>
                  <div className="flex items-end gap-1">
                    <p className="font-medium text-gray-700">Correo Personal:</p>
                    <p >{data.correoPersonal || 'N/A'}</p>
                  </div>
                  <div className="flex items-end gap-1">
                    <p className="font-medium text-gray-700">Celular:</p>
                    <p >{data.celular || 'N/A'}</p>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default AlumnoForm;
