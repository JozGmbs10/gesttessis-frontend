import React, { forwardRef } from "react";
import AsignaturaForm from "../AsignaturaForm";
import { Alumno } from "../../../interfaces/alumno";
import { Asignatura } from "../../../interfaces/asignatura";
import EditableCell from "../../Atoms/reactDataTableComponent/editableCell";
import useResponsiveColumns from "../../../hooks/useResponsiveColumns";
import { capitalizeFirstLetterOfEachWord } from "../../../utils/stringUtils";
import NoDataMessage from "../../Atoms/reactDataTableComponent/noDataMessage";
import { customStyles, paginationComponentOptions } from "../../../utils/dataTableStyles";
import DataTable from "react-data-table-component";
import Loader from "../../Atoms/Loader";
import { useMediaQuery } from "react-responsive";
import DocenteForm from "../DocenteForm";

interface EditAsignaturaModalProps {
  formData: Asignatura;
  errors: { [key: string]: string };
  isLoading: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPeriodoAcademicoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCellChange: (id: string, field: string, newValue: any) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onUpdate: (e: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

const EditAsignaturaModal = forwardRef<HTMLDialogElement, EditAsignaturaModalProps>(
  ({ formData, errors, isLoading, onChange, onPeriodoAcademicoChange, onCellChange, onKeyPress, onBlur, onUpdate, onClose }, ref) => {
    const isMobile = useMediaQuery({ maxWidth: 768 })

    // Definición de columnas para la tabla de alumnos con celdas editables
    const columnsAlumnos = [
      {
        name: 'Código',
        selector: (row: Alumno) => row.codigo,
        hideAt: "md",
        sortable: true,
        width: '7rem',
        cell: (row: Alumno) => (
          <EditableCell
            value={row.codigo}
            onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'codigo', newValue)}
          />
        ),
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
              <EditableCell
                value={row.nombre}
                onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'nombre', newValue)}
              />
            )}
          </>
        ),
      },
      {
        name: 'Apellidos',
        selector: (row: Alumno) => row.apellido,
        hideAt: "md",
        sortable: true,
        cell: (row: Alumno) => (
          <EditableCell
            value={row.apellido}
            onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'apellido', newValue)}
          />
        ),
      },
      {
        name: 'Correo institucional',
        selector: (row: Alumno) => row.correoInstitucional,
        hideAt: "md",
        cell: (row: Alumno) => (
          <EditableCell
            value={row.correoInstitucional}
            onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'correoInstitucional', newValue)}
          />
        ),
      },
      {
        name: 'Correo personal',
        selector: (row: Alumno) => row.correoPersonal,
        hideAt: "lg",
        cell: (row: Alumno) => (
          <EditableCell
            value={row.correoPersonal}
            onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'correoPersonal', newValue)}
          />
        ),
      },
      {
        name: 'Telefono',
        selector: (row: Alumno) => row.celular,
        width: '14%',
        hideAt: "lg",
        cell: (row: Alumno) => (
          <EditableCell
            value={row.celular}
            onChange={(newValue) => row.id !== undefined && onCellChange(row.id, 'celular', newValue)}
          />
        ),
      },
      // {
      //     name: 'Egresado',
      //     selector: (row: Alumno) => row.egresado,
      //     cell: (row: Alumno) => (
      //         <div className="flex justify-center w-full">
      //             <input type="checkbox" className="checkbox" checked={row.egresado}
      //                 onChange={(event) => handleCellChange(row.id, 'egresado', event.target.checked)}
      //             />
      //         </div>
      //     ),
      // },
    ];

    // Ajusta las columnas según la resolución de pantalla
    const rcColumnsAlumnos = useResponsiveColumns(columnsAlumnos);

    return (
      <dialog ref={ref} className="modal !m-0">
        <div className="modal-box w-11/12 max-w-5xl">
          <form onSubmit={onUpdate} className="grid grid-cols-1 gap-y-8 w-full mx-auto text-sm">
            {/* Sección: Información de la asignatura */}
            <AsignaturaForm
              formData={formData}
              errors={errors}
              isInModal={true}
              onChange={onChange}
              onBlur={onBlur}
              onPeriodoAcademicoChange={onPeriodoAcademicoChange}
              onKeyPress={onKeyPress}
            />

            {/* Sección: Datos del docente */}
            <DocenteForm
              formData={formData}
              errors={errors}
              isInModal={true}
              onChange={onChange}
              onBlur={onBlur}
              onKeyPress={onKeyPress}
            />

            {/* Sección: Datos de los alumnos */}
            <div className="w-full space-y-4 md:space-y-6 bg-gray-50 p-6 rounded-xl ">
              <h3 className='flex items-center gap-2 col-span-full text-lg font-bold text-black'>Datos de los alumnos</h3>
              {isMobile &&
                <p className="self-start text-gray-700">
                  ⚠️ Para editar los datos de los alumnos, por favor accede a la versión de escritorio.
                </p>
              }
              <div className='col-span-full w-full border border-gray-200 rounded-lg overflow-hidden'>
                <DataTable
                  columns={rcColumnsAlumnos}
                  data={formData.alumnos}
                  customStyles={customStyles}
                  noDataComponent={<NoDataMessage />}
                  pagination
                  paginationComponentOptions={paginationComponentOptions}
                  progressPending={isLoading}
                  progressComponent={<Loader></Loader>}
                  expandableRows={isMobile}
                  expandableRowsComponent={({ data }) => (
                    <div className="flex flex-col gap-2 p-4 bg-gray-50 shadow-inner text-sm border-b-[1px]">
                      <h3 className="flex justify-center items-center text-base font-semibold text-center">{capitalizeFirstLetterOfEachWord(data.nombre)} {capitalizeFirstLetterOfEachWord(data.apellido)}</h3>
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

            <div className="modal-action mt-0">
              <button type="button" className="btn" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn my-btn-primary" >Guardar cambios</button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button onClick={onClose}>✕</button>
        </form>
      </dialog>
    );
  }
);

export default EditAsignaturaModal;
