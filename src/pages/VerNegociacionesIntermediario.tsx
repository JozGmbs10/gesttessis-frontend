import ViewUsuarioModal from "../components/Organism/ViewUsuarioModal";
import SearchBar from "../components/molecules/SearchBar";
import VerNegociacionesTable from "../components/molecules/VerNegociacionesTable";
import { useVerNegociacionesIntermediario } from "../hooks/useVerNegociacionesIntermediario";

const VerNegociacionesIntermediario = () => {
    const {
        data,
        filteredData,
        agenteExternoData,
        viewModalRef,
        isLoading,
        SEARCH_OPTIONS,
        selectedOption,
        clearSearch,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        handleVerAgenteExterno,
        handleCloseModal,
    } = useVerNegociacionesIntermediario();
    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Lista de Negociaciones</h2>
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
                isUserIntermediario={true}
                onVerUsuario={handleVerAgenteExterno}
            />

            {/* Modal para ver informacion del agente externo */}
            <ViewUsuarioModal
                ref={viewModalRef}
                title="Información del Agente Externo"
                usuarioData={agenteExternoData}
                onClose={handleCloseModal}
            />
        </div>
    );
}
export default VerNegociacionesIntermediario;