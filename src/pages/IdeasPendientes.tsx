import SearchBar from "../components/molecules/SearchBar";
import IdeasPendientesTable from "../components/molecules/ideasPendientes/IdeasPendientesTable";
import UpdateStateIdeaModal from "../components/molecules/ideasPendientes/UpdateStateIdeaModal";
import { useIdeasPendientes } from "../hooks/useIdeasPendientes";

const IdeasPendientes = () => {
    const {
        data,
        isLoading,
        selectedOption,
        clearSearch,
        filteredData,
        SEARCH_OPTIONS,
        hasErrorOption,
        handleSelectOption,
        handleSearch,
        handleClearComplete,
        // Cambio de estado
        selectedIdea,
        selectedState,
        updateStateIdeaModalRef,
        setSelectedState,
        handleUpdateStateOpen,
        handleUpdateStateCancel,
        handleUpdateStateConfirm,
    } = useIdeasPendientes();

    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Lista de Ideas Pendientes</h2>
            <div className="flex flex-col w-full">
                <p className="self-start text-gray-700">
                    En esta sección se muestran todas las ideas registradas que actualmente se encuentran en estado 'pendiente', esperando su revisión. Desde aquí podrás aprobarlas o rechazarlas según corresponda. Si una idea es aprobada, pasará a ser publicada dentro de la plataforma.
                </p>
            </div>
            {/* Barra de busqueda */}
            <SearchBar
                options={SEARCH_OPTIONS}
                selectedOption={selectedOption}
                error={hasErrorOption}
                clearSearch={clearSearch}
                onSelectOption={handleSelectOption}
                onSearch={handleSearch}
                onClearComplete={handleClearComplete}
            />

            {/* Tabla de ideas pendientes */}
            <IdeasPendientesTable
                data={selectedOption ? filteredData : data}
                isLoading={isLoading}
                onUpdateStateOpen={handleUpdateStateOpen}
            />

            {/* Modal para cambiar el estado de la idea */}
            <UpdateStateIdeaModal
                ref={updateStateIdeaModalRef}
                selectedIdea={selectedIdea}
                selectedState={selectedState}
                setSelectedState={setSelectedState}
                onCancel={handleUpdateStateCancel}
                onConfirm={handleUpdateStateConfirm}
            />
        </div>
    );
}
export default IdeasPendientes;