import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useSearchBar } from "./useSearchBar";
import { IdeaPendiente } from "../interfaces/idea";
import { getIdeasRegistradas, updateIdeaValidation } from "../services/ideasService";

// Opciones para búsqueda
const SEARCH_OPTIONS = [
    { label: 'Código', value: 'codigo' },
    { label: 'Nombre de la idea', value: 'nombre' },
    { label: 'Código de autor(es)', value: 'codigos_autores' },
    { label: 'Código de profesor', value: 'codigo_profesor' },
];

export const useIdeasPendientes = () => {
    const updateStateIdeaModalRef = useRef<HTMLDialogElement>(null);
    const [data, setData] = useState<IdeaPendiente[]>([]);
    const [selectedIdea, setSelectedIdea] = useState<IdeaPendiente | undefined>(undefined);
    const [selectedState, setSelectedState] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const {
        searchTerm,
        selectedOption,
        clearSearch,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
    } = useSearchBar();

    useEffect(() => {
        const fetchIdeas = async () => {
            try {
                const ideas = await getIdeasRegistradas();
                const ideasPendientes = ideas.filter(idea => idea.estado === 'Pendiente');
                setData(ideasPendientes);
            } catch (error) {
                toast.error("Error al obtener las ideas.");
                console.error(`Error al obtener las ideas: ${error}`);
            } finally {
                setIsLoading(false);
            }
        };

        fetchIdeas();
    }, []);

    const handleUpdateStateOpen = (idea: IdeaPendiente) => {
        if (!idea || !idea._id) {
            toast.error('Información no disponible.');
            return;
        }
        setSelectedIdea(idea);
        updateStateIdeaModalRef.current?.showModal();
    };

    const handleUpdateStateConfirm = async () => {
        if (!selectedIdea || !selectedState) return;

        const isApproved = selectedState === "Aprobada";
        const body = JSON.stringify({
            "_id_registrada": selectedIdea._id,
            "codigo_profesor": selectedIdea.codigo_profesor,
            "isApproved": isApproved,
        });

        updateStateIdeaModalRef.current?.close();
        const updatePromise = updateIdeaValidation(body);
        toast.promise(
            updatePromise,
            {
                loading: 'Cambiando estado de idea...',
                success: `Idea ${selectedState.toLowerCase()} correctamente!`,
                error: (err: Error) => err.message || 'Ocurrió un error al actualizar el estado de la idea.',
            }
        ).then(() => {
            setData((prevData) =>
                prevData.filter((idea) => idea._id !== selectedIdea._id)
            );
        }).finally(() => {
            handleUpdateStateCancel();
        });
    };

    const handleUpdateStateCancel = () => {
        // Limpieza y cierre del modal
        setSelectedIdea(undefined);
        setSelectedState(null);
        updateStateIdeaModalRef.current?.close();
    }

    const filteredData = data.filter((idea) => {
        switch (selectedOption?.value) {
            case 'codigo':
                return String(idea.codigo).includes(searchTerm);
            case 'nombre':
                return idea.nombre.toLowerCase().includes(searchTerm.toLowerCase());
            case 'codigos_autores':
                return idea.codigos_autores.some(codigo => codigo.includes(searchTerm));
            case 'codigo_profesor':
                return idea.codigo_profesor.includes(searchTerm);
            default:
                return false;
        }
    });

    return {
        // Data y búsqueda
        data,
        isLoading,
        SEARCH_OPTIONS,
        selectedOption,
        clearSearch,
        filteredData,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        // Cambio de estado
        selectedIdea,
        selectedState,
        updateStateIdeaModalRef,
        setSelectedState,
        handleUpdateStateOpen,
        handleUpdateStateConfirm,
        handleUpdateStateCancel,
    };
};