import ViewUsuarioModal from "../components/Organism/ViewUsuarioModal";
import SearchBar from "../components/molecules/SearchBar";
import VerNegociacionesTable from "../components/molecules/VerNegociacionesTable";
import { useVerNegociacionesExterno } from "../hooks/useVerNegociacionesExterno";

const VerNegociacionesExterno = () => {
    const {
        data,
        filteredData,
        intermediarioData,
        viewModalRef,
        isLoading,
        SEARCH_OPTIONS,
        selectedOption,
        clearSearch,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        handleVerIntermediario,
        handleCloseModal,
    } = useVerNegociacionesExterno();
    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Lista de Negociaciones</h2>
            <div className="flex flex-col w-full">
                <p className="self-start text-gray-700">
                    En este apartado, podrás ver y dar seguimiento a todas las negociaciones registradas para las tesis activas que has solicitado. Encontrarás el estado actual de tus solicitudes y podrás monitorear su progreso.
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

            {/* Tabla de negociaciones */}
            <VerNegociacionesTable
                data={selectedOption ? filteredData : data}
                isLoading={isLoading}
                isUserIntermediario={false}
                onVerUsuario={handleVerIntermediario}
            />

            {/* Modal para ver informacion del intermediario */}
            <ViewUsuarioModal
                ref={viewModalRef}
                title="Información del Intermediario"
                usuarioData={intermediarioData}
                onClose={handleCloseModal}
            />
        </div>
    );
}
export default VerNegociacionesExterno;