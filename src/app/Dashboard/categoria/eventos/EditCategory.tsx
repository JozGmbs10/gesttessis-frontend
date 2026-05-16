import { useEffect, useState } from "react";
import { Categoria, SubCategoria } from "../../../../interfaces/categoria";
import Input from "../../../../components/Atoms/Input";

import DataTable from "react-data-table-component";
import { customStyles, paginationComponentOptions, SubcategoriaTable } from "../CategoryTable";
import IconDelete from "../../../../img/delete_24dp.svg?react";
import IconAdd from "../../../../img/add_24dp.svg?react";
import NoDataMessage from "../../../../components/Atoms/reactDataTableComponent/noDataMessage";

interface EditModalProps {
  modalRef: React.RefObject<HTMLDialogElement>;
  categoria: Categoria | null;
  onClose: () => void;
  onSave: (categoryId: string, categoryName: string, originalName: string) => Promise<boolean>;
  subcategorias: SubCategoria[];
  isSubmitting: boolean;
  onAddSubcategoria: (name: string) => void;
  onUpdateSubcategoria: (id: string, name: string) => void;
  onRemoveSubcategoria: (id: string) => void;
}

export function EditModal({
  modalRef,
  categoria,
  onClose,
  onSave,
  subcategorias,
  isSubmitting,
  onAddSubcategoria,
  onUpdateSubcategoria,
  onRemoveSubcategoria,
}: EditModalProps) {
  const [categoryName, setCategoryName] = useState('');
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (categoria) {
      setCategoryName(categoria.name);
    }
  }, [categoria]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoria) return;

    const success = await onSave(
      categoria._id,
      categoryName,
      categoria.name
    );

    if (success) {
      onClose();
    }
  };

  const handleAddSubcategoria = () => {
    if (inputValue.trim()) {
      onAddSubcategoria(inputValue);
      setInputValue('');
    }
  };

  return (
    <dialog ref={modalRef} id="edit-modal" className="modal !m-0">
      <div className="modal-box bg-white w-11/12">
        <form id="edit-categoria" onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <h3 className='text-lg font-bold text-black'>Editar Categoría</h3>
          <Input
            id="nombre"
            name="nombre"
            type="text"
            className='mt-1 text-sm'
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Nombre"
          />
          <h3 className='text-lg font-bold text-black'>Subcategorías</h3>
          <div className="flex items-center gap-2">
            <div className="grow">
              <Input
                id="newCategoria"
                name="newCategoria"
                type="text"
                className='w-full text-sm'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Escriba una nueva subcategoría..."
              />
            </div>
            <button
              type="button"
              className="btn my-btn-edit"
              onClick={handleAddSubcategoria}
            >
              <IconAdd />
              <span className="hidden sm:inline">Agregar</span>
            </button>
          </div>
          <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <SubcategoriaTable
              subcategorias={subcategorias}
              onUpdate={onUpdateSubcategoria}
              onRemove={onRemoveSubcategoria}
              customStyles={customStyles}
            />
          </div>
          <div className="modal-action">
            <button type="button" className="btn" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn my-btn-primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="loading loading-dots loading-md text-[var(--button-primary-color)]"></span>
              ) : (
                'Guardar cambios'
              )}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button className="btn-backdrop" onClick={onClose}>✕</button>
      </form>
    </dialog>
  );
}

interface AddModalProps {
  modalRef: React.RefObject<HTMLDialogElement>;
  onClose: () => void;
  onSubmit: (nombre: string, subcategorias: { name: string }[]) => Promise<void>;
}

export function AddModal({
  modalRef,
  onClose,
  onSubmit,
}: AddModalProps) {
  const [nombreCategoria, setNombreCategoria] = useState('');
  const [nombreSubcategoria, setNombreSubcategoria] = useState('');
  const [nuevasSubcategorias, setNuevasSubcategorias] = useState<{ name: string }[]>([]);

  const handleAddSubcategoria = () => {
    if (nombreSubcategoria.trim()) {
      setNuevasSubcategorias(prev => [...prev, { name: nombreSubcategoria }]);
      setNombreSubcategoria('');
    }
  };

  const handleRemoveSubcategoria = (index: number) => {
    setNuevasSubcategorias(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(nombreCategoria, nuevasSubcategorias);
  };

  return (
    <dialog ref={modalRef} id="add-modal" className="modal !m-0">
      <div className="modal-box bg-white w-11/12">
        <form id="add-categoria" onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <h3 className="text-lg font-bold text-black">Agregar Categoría</h3>
          <Input
            id="nombreCategoria"
            name="nombreCategoria"
            type="text"
            className="mt-1 text-sm"
            value={nombreCategoria}
            onChange={(e) => setNombreCategoria(e.target.value)}
            placeholder="Nombre de la categoría"
          />
          <h3 className="text-lg font-bold text-black">Subcategorías</h3>
          <div className="flex items-center gap-2">
            <div className="grow">
              <Input
                id="nombreSubcategoria"
                name="nombreSubcategoria"
                type="text"
                className="w-full text-sm"
                value={nombreSubcategoria}
                onChange={(e) => setNombreSubcategoria(e.target.value)}
                placeholder="Escriba una subcategoría..."
              />
            </div>
            <button type="button" className="btn my-btn-edit" onClick={handleAddSubcategoria}>
              <IconAdd />
              <span className="hidden sm:inline">Agregar</span>
            </button>
          </div>
          {nuevasSubcategorias.length > 0 && (
            <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
              <DataTable
                columns={[
                  {
                    name: 'Subcategoría',
                    selector: (row: { name: string }) => row.name,
                    cell: (row: { name: string }, index: number) => (
                      <div className="flex w-full items-center gap-4">
                        <button
                          type="button"
                          className="btn btn-square btn-square-layer text-red-500 hover:my-btn-delete"
                          onClick={() => handleRemoveSubcategoria(index)}
                        >
                          <IconDelete />
                        </button>
                        <span>{row.name}</span>
                      </div>
                    ),
                  },
                ]}
                data={nuevasSubcategorias}
                customStyles={customStyles}
                noDataComponent={<NoDataMessage />}
                pagination
                paginationComponentOptions={paginationComponentOptions}
                keyField="name"
              />
            </div>
          )}
          <div className="modal-action">
            <button type="button" className="btn" onClick={onClose}>Cancelar</button>
            <button
              type="submit"
              className="btn my-btn-primary"
              disabled={!nombreCategoria.trim() || nuevasSubcategorias.length === 0}
            >
              Registrar
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button className="btn-backdrop" onClick={onClose}>✕</button>
      </form>
    </dialog>
  );
}

interface DeleteModalProps {
  modalRef: React.RefObject<HTMLDialogElement>;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteModal({
  modalRef,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  return (
    <dialog ref={modalRef} id="confirm-delete-modal" className="modal !m-0">
      <div className="modal-box space-y-4">
        <h3 className="font-bold text-lg">Confirmar eliminación de categoría</h3>
        <div className="text-sm md:text-base text-gray-700">
          <p className="">Esta acción no se puede deshacer.</p>
        </div>
        <div className="modal-action">
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn my-btn-delete" onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </dialog>
  );
}
