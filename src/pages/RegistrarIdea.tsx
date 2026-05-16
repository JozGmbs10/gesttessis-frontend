import React from 'react';
import FormButtons from '../components/molecules/FormButtons';
import InfoIdeaForm from '../components/molecules/registrarIdea/InfoIdeaForm';
import DetallesAcademicosForm from '../components/molecules/registrarIdea/DetallesAcademicosForm';
import { useRegistrarIdea } from '../hooks/useRegistrarIdea';

const RegistrarIdea: React.FC = () => {
    const {
        formData,
        isSubmitting,
        categoriasOptions,
        subCategoriasOptions,
        asignaturasOptions,
        seccionesOptions,
        gruposOptions,
        selectedCategorias,
        selectedSubCategorias,
        selectedCurso,
        selectedSeccion,
        selectedGrupo,
        handleTextAreaChange,
        handleSelectCategorias,
        handleSelectSubCategorias,
        handleSelectAsignatura,
        handleSelectSeccion,
        handleSelectGrupo,
        handleClear,
        handleSubmit,
    } = useRegistrarIdea();

    return (
        <div className="flex flex-col justify-start items-center w-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>
                Nueva Idea de Investigación
            </h2>
            <div className="flex flex-col w-full">
                <p className="self-end text-gray-500 mt-2"><span className="text-red-500">*</span>Campo obligatorio</p>
            </div>
            <form className="w-full space-y-8" onSubmit={handleSubmit} autoComplete="off">
                {/* Sección: Información de la Idea */}
                <InfoIdeaForm
                    formData={formData}
                    categoriasOptions={categoriasOptions}
                    subCategoriasOptions={subCategoriasOptions}
                    selectedCategorias={selectedCategorias}
                    selectedSubCategorias={selectedSubCategorias}
                    onTextAreaChange={handleTextAreaChange}
                    onSelectCategorias={handleSelectCategorias}
                    onSelectSubCategorias={handleSelectSubCategorias}
                />

                <DetallesAcademicosForm
                    asignaturasOptions={asignaturasOptions}
                    seccionesOptions={seccionesOptions}
                    gruposOptions={gruposOptions}
                    selectedCurso={selectedCurso}
                    selectedSeccion={selectedSeccion}
                    selectedGrupo={selectedGrupo}
                    onSelectAsignatura={handleSelectAsignatura}
                    onSelectSeccion={handleSelectSeccion}
                    onSelectGrupo={handleSelectGrupo}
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

export default RegistrarIdea;