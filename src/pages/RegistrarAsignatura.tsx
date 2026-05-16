import AsignaturaForm from "../components/molecules/AsignaturaForm";
import DocenteForm from "../components/molecules/DocenteForm";
import FormButtons from "../components/molecules/FormButtons";
import { useRegistrarAsignatura } from "../hooks/useRegistrarAsignatura";

/**
 * Componente funcional para registrar una asignatura.
 * Contiene lógica de validación, manejo de estados y envío de datos.
 */
const RegistrarAsignatura = () => {
    const {
        formData,
        errors,
        isSubmitting,
        handleChange,
        handlePeriodoAcademicoChange,
        handleKeyPress,
        handleBlur,
        handleClear,
        handleSubmit,
    } = useRegistrarAsignatura();

    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Registrar Asignatura</h2>
            <div className="flex flex-col w-full">
                <p className="self-end text-gray-500 mt-2"><span className="text-red-500">*</span>Campo obligatorio</p>
            </div>
            <form className="w-full space-y-8" onSubmit={handleSubmit} autoComplete="off">
                {/* Sección: Información de la asignatura */}
                <AsignaturaForm
                    formData={formData}
                    errors={errors}
                    isInModal={false}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onPeriodoAcademicoChange={handlePeriodoAcademicoChange}
                    onKeyPress={handleKeyPress}
                />

                {/* Sección: Datos del docente */}
                <DocenteForm
                    formData={formData}
                    errors={errors}
                    isInModal={false}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onKeyPress={handleKeyPress}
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
};

export default RegistrarAsignatura;