import FormButtons from "../components/molecules/FormButtons";
import SeguimientoIdeaForm from "../components/molecules/seguimientoIdea/SeguimientoIdeaForm";
import { useSeguimientoIdea } from "../hooks/useSeguimientoIdea";

const SeguimientoIdea = () => {
    const {
        ideasSeparadasOptions,
        selectedIdeaSeparada,
        formDataNewIdea,
        errors,
        isSubmitting,
        handleSelectIdea,
        handleChange,
        handleTextAreaChange,
        handleKeyPress,
        handleBlur,
        handleClear,
        handleSubmit,
    } = useSeguimientoIdea();

    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Actualización de Información de la Idea</h2>
            <div className="flex flex-col w-full">
                <p className="self-start text-gray-700">
                    En esta sección, debes confirmar si la idea original ha sufrido modificaciones. <b>Este proceso debe realizarse para cada uno de los tres cursos</b> relacionados con el desarrollo de la tesis (Metodología de la Elaboración de Tesis, Desarrollo de Proyectos de Tesis I y Desarrollo de Proyectos de Tesis II). Esto nos permitirá actualizar la información si es necesario. Si no hay cambios, simplemente deja los campos no obligatorios en blanco y guarda.
                </p>
                <p className="self-end text-gray-500 mt-2"><span className="text-red-500">*</span>Campo obligatorio</p>
            </div>
            <form className="w-full space-y-8" onSubmit={handleSubmit} autoComplete="off">
                <SeguimientoIdeaForm
                    ideasOptions={ideasSeparadasOptions}
                    selectedIdea={selectedIdeaSeparada}
                    formDataNewIdea={formDataNewIdea}
                    errors={errors}
                    onSelectIdea={handleSelectIdea}
                    onChange={handleChange}
                    onTextAreaChange={handleTextAreaChange}
                    onKeyPress={handleKeyPress}
                    onBlur={handleBlur}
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
export default SeguimientoIdea;