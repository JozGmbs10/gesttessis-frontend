import { useEffect, useRef, useState } from "react";
import { Categoria, SubCategoria, SubcategoryChange } from "../../../../interfaces/categoria";
import { categoriaService } from "../service/CategoriaService";
import toast from "react-hot-toast";


export function useCategorias() {
  const [isLoading, setIsLoading] = useState(true);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const fetchCategorias = async () => {
    setIsLoading(true);
    try {
      const data = await categoriaService.fetchAll();
      setCategorias(data);
    } catch (error) {
      console.error('Error fetching categorias:', error);
      toast.error('Error al obtener las categorías.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const deleteCategoria = async (id: string) => {
    try {
      await categoriaService.delete(id);
      setCategorias(prev => prev.filter(categoria => categoria._id !== id));
      toast.success('Categoría eliminada exitosamente!');
      return true;
    } catch (error) {
      toast.error('Error al eliminar la categoría');
      return false;
    }
  };

  return { categorias, isLoading, fetchCategorias, deleteCategoria };
}

export function useSubcategorias(initialSubcategorias: SubCategoria[] = []) {
  const [subcategorias, setSubcategorias] = useState<SubCategoria[]>(initialSubcategorias);
  const [pendingChanges, setPendingChanges] = useState<SubcategoryChange[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setSubcategorias(initialSubcategorias);
    setPendingChanges([]);
  }, [initialSubcategorias]);

  const addSubcategoria = (name: string) => {
    if (!name.trim()) return;
    
    setPendingChanges(prev => [...prev, { type: 'add', newName: name }]);
    setSubcategorias(prev => [...prev, { _id: Date.now().toString(), name }]);
  };

  const updateSubcategoria = (id: string, newName: string) => {
    const subcat = subcategorias.find(sub => sub._id === id);
    if (!subcat) return;

    setPendingChanges(prev => [
      ...prev,
      { type: 'update', oldName: subcat.name, newName }
    ]);

    setSubcategorias(prev =>
      prev.map(sub => sub._id === id ? { ...sub, name: newName } : sub)
    );
  };

  const removeSubcategoria = (id: string) => {
    const subcat = subcategorias.find(sub => sub._id === id);
    if (!subcat) return;

    setPendingChanges(prev => [
      ...prev,
      { type: 'remove', oldName: subcat.name }
    ]);

    setSubcategorias(prev => prev.filter(sub => sub._id !== id));
  };

  const saveChanges = async (categoryId: string, categoryName: string, originalName: string) => {
    if (isSubmitting) return false;
    
    const hasNameChanged = originalName !== categoryName;
    const hasSubcategoryChanges = pendingChanges.length > 0;

    if (!hasNameChanged && !hasSubcategoryChanges) {
      toast('No se detectaron cambios.');
      return true;
    }

    setIsSubmitting(true);
    try {
      if (hasNameChanged) {
        await categoriaService.update(categoryId, categoryName);
      }

      for (const change of pendingChanges) {
        switch (change.type) {
          case 'add':
            if (change.newName) {
              await categoriaService.createSubcategoria(categoryId, change.newName);
            }
            break;
          case 'update':
            if (change.oldName && change.newName) {
              await categoriaService.updateSubcategoria(categoryId, change.oldName, change.newName);
            }
            break;
          case 'remove':
            if (change.oldName) {
              await categoriaService.deleteSubcategoria(categoryId, change.oldName);
            }
            break;
        }
      }
      
      toast.success('Cambios guardados con éxito.');
      return true;
    } catch (error) {
      console.error('Error guardando cambios:', error);
      toast.error('Error al guardar cambios.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    subcategorias,
    pendingChanges,
    isSubmitting,
    addSubcategoria,
    updateSubcategoria,
    removeSubcategoria,
    saveChanges,
  };
}

export function useModal<T = any>() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const [modalData, setModalData] = useState<T | null>(null);

  const openModal = (data?: T) => {
    if (data) setModalData(data);
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
    setModalData(null);
  };

  return { modalRef, modalData, openModal, closeModal };
}