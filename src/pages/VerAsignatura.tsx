import { useVerAsignatura } from "../hooks/useVerAsignatura";
import ConfirmDeleteModal from "../components/Organism/ConfirmDeleteModal";
import AsignaturaTable from "../components/molecules/verAsignatura/AsignaturaTable";
import EditAsignaturaModal from "../components/molecules/verAsignatura/EditAsignaturaModal";
import SearchBar from "../components/molecules/SearchBar";

/**
 * Componente para visualizar, editar y eliminar asignaturas.
 */
const VerAsignatura = () => {
    const {
        data,
        isLoading,
        selectedOption,
        clearSearch,
        filteredData,
        SEARCH_OPTIONS,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        // Edición y eliminación
        formData,
        errors,
        editModalRef,
        deleteModalRef,
        deleteCourseName,
        handleCellChange,
        handleChange,
        handlePeriodoAcademicoChange,
        handleKeyPress,
        handleBlur,
        handleDeleteClick,
        handleDeleteCancel,
        handleDeleteConfirm,
        handleEdit,
        handleUpdate,
        handleCloseModal,
    } = useVerAsignatura();

    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>Lista de Asignaturas</h2>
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

            {/* Tabla de asignaturas */}
            <AsignaturaTable
                data={selectedOption ? filteredData : data}
                isLoading={isLoading}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
            />

            {/* Modal para eliminación de asignatura */}
            <ConfirmDeleteModal
                ref={deleteModalRef}
                title="Confirmar eliminación de la asignatura"
                message={`Estás a punto de eliminar la asignatura "${deleteCourseName?.toUpperCase()}". Esta acción no se puede deshacer.`}
                onCancel={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
            />

            {/* Modal para edición de asignatura */}
            <EditAsignaturaModal
                ref={editModalRef}
                formData={formData}
                errors={errors}
                isLoading={isLoading}
                onChange={handleChange}
                onPeriodoAcademicoChange={handlePeriodoAcademicoChange}
                onCellChange={handleCellChange}
                onKeyPress={handleKeyPress}
                onBlur={handleBlur}
                onUpdate={handleUpdate}
                onClose={handleCloseModal}
            />
        </div>
    );
}
export default VerAsignatura;