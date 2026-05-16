import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useSearchBar } from "./useSearchBar";
import { Negociaciones } from "../interfaces/negociaciones";
import { Intermediario } from "../interfaces/intermediario";
import { getNegociacionesExterno } from "../services/negociacionService";
import { getIntermediario } from "../services/intermediarioService";
import { useUserStore } from "../store/userStore";

// Opciones para búsqueda
const SEARCH_OPTIONS = [
    { label: 'Código de la Negociación', value: 'codigo' },
    { label: 'Código de la Tesis', value: 'codigoTesis' },
    { label: 'Fecha de Emisión', value: 'fechaRegistroNegociacion' },
    { label: 'Estado', value: 'estado' },
];

export const useVerNegociacionesExterno = () => {
    const user = useUserStore((state) => state.user);
    const viewModalRef = useRef<HTMLDialogElement>(null);
    const intermediariosCache = useRef<Record<string, Intermediario>>({});
    const [data, setData] = useState<Negociaciones[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [intermediarioData, setIntermediarioData] = useState<Intermediario | undefined>(undefined);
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
        if (!user) return; // Si user es null, no ejecutamos el fetch

        const fetchNegociaciones = async () => {
            try {
                const negociaciones = await getNegociacionesExterno(user.codigo);
                setData(negociaciones);
            } catch (error) {
                toast.error("Error al obtener las negociaciones.");
                console.error(`Error al obtener las negociaciones: ${error}`);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNegociaciones();
    }, [user]);

    const handleVerIntermediario = async (codigoIntermediario: string) => {
        if (!codigoIntermediario || codigoIntermediario === "Información no disponible") {
            toast.error('Información no disponible.');
            return;
        }

        // Si se ha cargado, usar la información cacheada
        if (intermediariosCache.current[codigoIntermediario]) {
            setIntermediarioData(intermediariosCache.current[codigoIntermediario]);
            viewModalRef.current?.show();
            return;
        }

        try {
            const intermediario = await getIntermediario(codigoIntermediario);

            if (!intermediario) {
                toast.error('No se encontró la información del intermediario.');
                return;
            }

            // Guardar en caché
            intermediariosCache.current[codigoIntermediario] = intermediario;
            setIntermediarioData(intermediario);
            viewModalRef.current?.show();
        } catch (error) {
            toast.error('No se encontró la información del intermediario.');
            console.error("Error al obtener la información del intermediario.", error);
        }
    };

    const handleCloseModal = () => {
        viewModalRef.current?.close();
        setIntermediarioData(undefined);
    };

    const filteredData = data.filter((negociacion) => {
        switch (selectedOption?.value) {
            case 'codigo':
                return String(negociacion.codigo).includes(searchTerm);
            case 'codigoTesis':
                return String(negociacion.codigoTesis).includes(searchTerm);
            case 'fechaRegistroNegociacion':
                return negociacion.fechaRegistroNegociacion.includes(searchTerm);
            case 'estado':
                return negociacion.estado.toLowerCase().includes(searchTerm.toLowerCase());
            default:
                return false;
        }
    });

    return {
        data,
        filteredData,
        intermediarioData,
        viewModalRef,
        isLoading,
        SEARCH_OPTIONS,
        selectedOption,
        clearSearch,
        searchTerm,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        handleVerIntermediario,
        handleCloseModal,
    };
};