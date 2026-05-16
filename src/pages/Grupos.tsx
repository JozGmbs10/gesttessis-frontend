import { useMediaQuery } from "react-responsive";
import OptionsList from "../components/Atoms/optionsList/OptionsList";
import iconBook from "../img/books.png"
import AlumnoForm from "../components/molecules/AlumnoForm";
import { useGrupos } from "../hooks/useGrupos";
import FormButtons from "../components/molecules/FormButtons";

/**
 * Componente para la creación de grupos de alumnos asociados a una asignatura y sección.
 */
const Grupos = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 })
  const {
    // Propiedades de Asignatura
    asignaturaOptions,
    selectedAsignatura,
    seccionesOptions,
    selectedSeccion,
    handleAsignaturaSelect,
    handleSeccionSelect,

    // Propiedades de Alumno
    alumnoActual,
    formData,
    errors,
    selectedRows,
    setSelectedRows,
    handleChange,
    handleKeyPress,
    handleBlur,
    handleCorreoInstitucionalChange,
    handleAgregarAlumno,
    handleEliminarSeleccionados,

    // Propiedades generales
    isSubmitting,
    handleClear,
    handleSubmit,
  } = useGrupos();

  return (
    <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
      <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>
        Creación de Grupo
      </h2>
      <div className="flex flex-col w-full">
        <p className="self-start text-gray-700">
          En esta sección, podrás formar grupos de estudiantes asociados a una asignatura y una sección específica. Esto facilitará la organización de los alumnos dentro del curso.
        </p>
        <p className="self-end text-gray-500 mt-2"><span className="text-red-500">*</span>Campo obligatorio</p>
      </div>
      <form className="w-full space-y-8" onSubmit={handleSubmit} autoComplete="off">
        {/* Sección: Asignatura */}
        <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
          <h3 className='flex items-center gap-2 col-span-full text-xl font-bold text-black'>
            <img src={iconBook} alt="" />Asignatura
          </h3>
          <div className="grid grid-cols-1 gap-y-10 w-full mx-auto
                        md:grid md:grid-cols-2 md:gap-x-10
                        lg:grid lg:grid-cols-3 lg:gap-x-10">
            <div className='w-full mx-auto'>
              <label htmlFor="codigo_asignatura">Nombre<span className="text-red-500"> *</span></label>
              <OptionsList
                id='codigo_asignatura'
                name='codigo_asignatura'
                placeholder='Seleccione asignatura'
                extraClasses='mt-1'
                options={asignaturaOptions}
                value={selectedAsignatura}
                onChange={handleAsignaturaSelect}
              />
            </div>
            <div className='w-full mx-auto'>
              <label htmlFor="seccion">Sección<span className="text-red-500"> *</span></label>
              <OptionsList
                id='seccion'
                name='seccion'
                placeholder='Seleccione la sección'
                extraClasses='mt-1'
                options={seccionesOptions}
                value={selectedSeccion}
                onChange={handleSeccionSelect}
              />
            </div>
          </div>
        </div>

        {/* Sección: Datos del alumno */}
        <AlumnoForm
          alumno={alumnoActual}
          alumnos={formData.alumnos}
          errors={errors}
          isMobile={isMobile}
          selectedRows={selectedRows}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyPress={handleKeyPress}
          onCorreoInstitucionalChange={handleCorreoInstitucionalChange}
          onAgregarAlumno={handleAgregarAlumno}
          onEliminarSeleccionados={handleEliminarSeleccionados}
          onSelectedRowsChange={setSelectedRows}
        />

        {/* Sección: Botones */}
        <FormButtons
          onClear={handleClear}
          isSubmitting={isSubmitting}
          clearButtonText="Limpiar"
          submitButtonText="Registrar"
        />
      </form>
    </div>
  );
}
export default Grupos;
