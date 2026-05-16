import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Asignatura } from "../interfaces/asignatura";
import { Alumno } from "../interfaces/alumno";
import { deleteAsignatura, getAsignaturas, updateAsignatura } from "../services/asignaturaService";
import { validateAsignaturaField } from "../validations/asignaturaValidation";
import { defaultAsignatura } from "../constants/asignatura";
import { useSearchBar } from "./useSearchBar";
import { isAlphanumeric, isNumeric } from "../validations/allValidations";

// Opciones para búsqueda
const SEARCH_OPTIONS = [
    { label: 'Código', value: 'codigo' },
    { label: 'Nombre del curso', value: 'curso' },
    { label: 'Plan de estudio', value: 'planEstudio' },
];

export const useVerAsignatura = () => {
    const [data, setData] = useState<Asignatura[]>([]);
    const [originalData, setOriginalData] = useState<Asignatura | undefined>(undefined);
    const [alumnos, setAlumnos] = useState<Alumno[]>([]);
    const editModalRef = useRef<HTMLDialogElement>(null);
    const [formData, setFormData] = useState<Asignatura>(defaultAsignatura);
    const deleteModalRef = useRef<HTMLDialogElement>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [deleteCourseName, setDeleteCourseName] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const {
        searchTerm,
        selectedOption,
        clearSearch,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
    } = useSearchBar();

    /**
     * Obtiene las asignaturas desde la API y actualiza el estado.
     */
    const fetchAsignaturas = async () => {
        try {
            const asignaturas = await getAsignaturas();
            setData(asignaturas);
        } catch (error) {
            toast.error("Error al obtener las asignaturas.");
            console.error(`Error al obtener las asignaturas: ${error}`);
        } finally {
            setIsLoading(false);
        }
    };

    // Llamada inicial para cargar las asignaturas
    useEffect(() => {
        fetchAsignaturas();
    }, []);

    /**
     * Maneja la edición de una celda en la tabla de alumnos.
     * @param id - Identificador único del alumno.
     * @param field - Campo a actualizar.
     * @param newValue - Nuevo valor ingresado.
     */
    const handleCellChange = (id: string, field: string, newValue: any) => {
        if (id === null) {
            console.warn('No se puede editar el alumno con id null');
            return; // No hacer nada si el id es null
        }

        // Convertir el valor nuevo a booleano si es necesario.
        const updatedValue = field === 'egresado' ? !!newValue : newValue;

        // Actualizar el estado local de alumnos.
        const updatedAlumnos = alumnos.map(alumno =>
            alumno.id === id ? { ...alumno, [field]: updatedValue } : alumno
        );

        setAlumnos(updatedAlumnos);

        // Actualizar el formData con los nuevos alumnos si existe
        setFormData(prev => prev ? { ...prev, alumnos: updatedAlumnos } : prev);
    };

    // Filtra la lista de asignaturas de acuerdo a la opción seleccionada y el término de búsqueda.
    const filteredData = data.filter((asignatura) => {
        switch (selectedOption?.value) {
            case 'codigo':
                return String(asignatura.codigo).includes(searchTerm);
            case 'curso':
                return asignatura.nombreDeCurso.toLowerCase().includes(searchTerm.toLowerCase());
            case 'planEstudio':
                return asignatura.planEstudios.includes(searchTerm);
            default:
                return false;
        }
    });

    /**
     * Maneja el cambio en los inputs del formulario de edición.
     * Permite actualizar propiedades anidadas separadas por un punto en el nombre.
     * @param event - Evento de cambio del input.
     */
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        if (!formData) return;

        const keys = name.split('.');
        if (keys.length === 1) {
            setFormData({ ...formData, [name]: value });
        } else {
            const nestedValue = formData[keys[0] as keyof Asignatura];
            if (typeof nestedValue === 'object' && nestedValue !== null) {
                setFormData({
                    ...formData,
                    [keys[0]]: {
                        ...nestedValue,
                        [keys[1]]: value,
                    },
                });
            }
        }
    };

    /**
     * Maneja el cambio en el campo "periodoAcademico" formateándolo para permitir solo números
     * y añadir un guion luego de los primeros 4 dígitos.
     * @param event - Evento de cambio del input.
     */
    const handlePeriodoAcademicoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let value = event.target.value.replace(/\D/g, ''); // Filtrar solo números
        if (value.length > 4) {
            value = `${value.slice(0, 4)}-${value.slice(4, 5)}`; // Insertar guion después de los primeros 4 dígitos
        }

        setFormData(prevState => {
            if (!prevState) return prevState;
            return {
                ...prevState, // Mantiene los demas valores
                periodoAcademico: value, // Actualiza solo periodoAcademico
            };
        });
    };

    /**
     * Muestra el modal de eliminación y guarda el ID y nombre del curso a eliminar.
     * @param id - Identificador de la asignatura.
     * @param nombreDeCurso - Nombre del curso.
     */
    const handleDeleteClick = (id: string, nombreDeCurso: string) => {
        setDeleteId(id);
        setDeleteCourseName(nombreDeCurso);
        deleteModalRef.current?.showModal();
    };

    /**
     * Cancela la operación de eliminación y cierra el modal.
     */
    const handleDeleteCancel = () => {
        setDeleteId(null);
        deleteModalRef.current?.close();
    };

    /**
     * Confirma la eliminación de la asignatura y actualiza la lista de datos.
     */
    const handleDeleteConfirm = () => {
        if (!deleteId) return;

        deleteModalRef.current?.close();
        const deletePromise = deleteAsignatura(deleteId);
        toast.promise(
            deletePromise,
            {
                loading: 'Eliminando asignatura...',
                success: 'Asignatura eliminada exitosamente!',
                error: (err: Error) => err.message || 'Ocurrió un error al eliminar la asignatura.',
            }
        ).then(() => {
            // Actualizar el estado de la lista de asignaturas después de eliminar
            setData(prevData => prevData.filter(asignatura => asignatura.id !== deleteId));
        }).finally(() => {
            handleDeleteCancel();
        });
    };

    /**
     * Abre el modal de edición y carga los datos de la asignatura seleccionada.
     * @param row - Datos de la asignatura a editar.
     */
    const handleEdit = (row: Asignatura) => {
        setOriginalData(row);
        setFormData(row);
        setAlumnos(row.alumnos);
        editModalRef.current?.show();

        setTimeout(() => {
            const modalContent = editModalRef.current?.querySelector('.modal-box');
            if (modalContent) {
                modalContent.scrollTop = 0;
            }
        }, 0);
    };

    /**
     * Maneja el envío de la actualización de la asignatura.
     * Verifica cambios, valida errores y realiza la petición PATCH.
     * @param event - Evento del formulario.
     */
    const handleUpdate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!formData || JSON.stringify(formData) === JSON.stringify(originalData)) {
            toast('No se detectaron cambios.');
            handleCloseModal();
            return;
        }

        if (Object.values(errors).some(error => error !== "")) {
            toast.error("Por favor corrija los errores antes de enviar el formulario.");
            return;
        }

        editModalRef.current?.close();
        const updatePromise = updateAsignatura(formData);
        toast.promise(
            updatePromise,
            {
                loading: 'Actualizando asignatura...',
                success: 'Asignatura actualizada exitosamente!',
                error: (err: Error) => err.message || 'Ocurrió un error al actualizar la asignatura.',
            }
        ).then(() => {
            fetchAsignaturas();
        }).finally(() => {
            handleCloseModal();
        });
    };

    /**
     * Cierra el modal de edición y resetea los estados relacionados.
     */
    const handleCloseModal = () => {
        editModalRef.current?.close();
        setAlumnos([])
        setFormData(defaultAsignatura);
        setOriginalData(undefined);
        setErrors({});
    };

    /**
     * Permite únicamente la entrada de caracteres numéricos en ciertos inputs.
     * @param event - Evento de pulsación de tecla.
     */
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        const char = event.key;
        const fieldId = (event.target as HTMLInputElement).id;

        if (fieldId === "profesor.codigo") {
            if (!isAlphanumeric(char)) {
                event.preventDefault();
            }
        } else {
            if (!isNumeric(char)) {
                event.preventDefault();
            }
        }
    };

    /**
     * Manejador del evento onBlur para validar el campo al perder el foco.
     * @param event - Evento de pérdida de foco.
     */
    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        const { id, value } = event.target;
        const error = validateAsignaturaField(id, value);
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    return {
        // Data y búsqueda
        data,
        filteredData,
        isLoading,
        SEARCH_OPTIONS,
        selectedOption,
        clearSearch,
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
    };
};