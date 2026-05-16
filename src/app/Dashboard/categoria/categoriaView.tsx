import { useState } from "react";
import { customStyles } from "../../../utils/dataTableStyles";

import { Categoria } from "../../../interfaces/categoria";
import toast from "react-hot-toast";
import { AddModal, DeleteModal, EditModal } from "./eventos/EditCategory";
import { CategoriaTable } from "./CategoryTable";
import { useCategorias, useModal, useSubcategorias } from "./hooks/useCategoria";
import { categoriaService } from "./service/CategoriaService";

const CategoriaView = () => {
  const { categorias, isLoading, fetchCategorias, deleteCategoria } = useCategorias();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Modals
  const editModal = useModal<Categoria>();
  const deleteModal = useModal();
  const addModal = useModal();

  // Subcategorias handling
  const {
    subcategorias,
    isSubmitting,
    addSubcategoria,
    updateSubcategoria,
    removeSubcategoria,
    saveChanges
  } = useSubcategorias(editModal.modalData?.subcategorias || []);

  // Edit handlers
  const handleEditClick = (categoria: Categoria) => {
    editModal.openModal(categoria);
  };

  // Delete handlers
  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    deleteModal.openModal();
  };

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await deleteCategoria(deleteId);
      deleteModal.closeModal();
      setDeleteId(null);
    }
  };

  const handleAddSubmit = async (nombre: string, subcategorias: { name: string }[]) => {
    try {
      await categoriaService.create(nombre, subcategorias);
      toast.success('Categoría agregada exitosamente');
      addModal.closeModal();
      fetchCategorias();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al agregar la categoría');
    }
  };

  return (
    <div className="flex flex-col justify-start items-center w-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
      <h2 className='text-2xl md:text-3xl font-bold text-black items-start text-center'>
        Listado de Categorías
      </h2>

      <div className="w-full flex justify-end mb-4">
        <button
          onClick={() => addModal.openModal()}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <span className="hidden md:inline">Añadir Categoría</span>
          <span className="md:hidden">Añadir</span>
          <span className="text-xl">+</span>
        </button>
      </div>

      <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <CategoriaTable
          categorias={categorias || []}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          customStyles={customStyles}
          isLoading={isLoading}
        />
      </div>

      <EditModal
        modalRef={editModal.modalRef}
        categoria={editModal.modalData}
        onClose={editModal.closeModal}
        onSave={saveChanges}
        subcategorias={subcategorias}
        isSubmitting={isSubmitting}
        onAddSubcategoria={addSubcategoria}
        onUpdateSubcategoria={updateSubcategoria}
        onRemoveSubcategoria={removeSubcategoria}
      />

      <DeleteModal
        modalRef={deleteModal.modalRef}
        onClose={deleteModal.closeModal}
        onConfirm={handleDeleteConfirm}
      />

      <AddModal
        modalRef={addModal.modalRef}
        onClose={addModal.closeModal}
        onSubmit={handleAddSubmit}
      />
    </div>
  );
};

export default CategoriaView;
