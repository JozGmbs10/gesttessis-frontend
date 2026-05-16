import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useSearchBar } from "./useSearchBar";
import { Negociaciones } from "../interfaces/negociaciones";
import { AgenteExterno } from "../interfaces/intermediario";
import { getNegociacionesIntermediario } from "../services/negociacionService";
import { getAgenteExterno } from "../services/agenteExternoService";
import { useUserStore } from "../store/userStore";

// Opciones para búsqueda
const SEARCH_OPTIONS = [
    { label: 'Código de la Negociación', value: 'codigo' },
    { label: 'Código de la Tesis', value: 'codigoTesis' },
    { label: 'Fecha de Emisión', value: 'fechaRegistroNegociacion' },
    { label: 'Estado', value: 'estado' },
];

export const useVerNegociacionesIntermediario = () => {
    const user = useUserStore((state) => state.user);
    const viewModalRef = useRef<HTMLDialogElement>(null);
    const agenteExternoCache = useRef<Record<string, AgenteExterno>>({});
    const [data, setData] = useState<Negociaciones[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [agenteExternoData, setAgenteExternoData] = useState<AgenteExterno | undefined>(undefined);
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
                const negociaciones = await getNegociacionesIntermediario();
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

    const handleVerAgenteExterno = async (codigoAgenteExterno: string) => {
        if (!codigoAgenteExterno || codigoAgenteExterno === "Información no disponible") {
            toast.error('Información no disponible.');
            return;
        }

        // Si se ha cargado, usar la información cacheada
        if (agenteExternoCache.current[codigoAgenteExterno]) {
            setAgenteExternoData(agenteExternoCache.current[codigoAgenteExterno]);
            viewModalRef.current?.show();
            return;
        }

        try {
            const agenteExterno = await getAgenteExterno(codigoAgenteExterno);

            if (!agenteExterno) {
                toast.error('No se encontró la información del agente externo.');
                return;
            }

            // Guardar en caché
            agenteExternoCache.current[codigoAgenteExterno] = agenteExterno;
            setAgenteExternoData(agenteExterno);
            viewModalRef.current?.show();
        } catch (error) {
            toast.error('No se encontró la información del agente externo.');
            console.error("Error al obtener la información del agente externo.", error);
        }
    };

    const handleCloseModal = () => {
        viewModalRef.current?.close();
        setAgenteExternoData(undefined);
    };

    const filteredData = data.filter((negociacion) => {
        switch (selectedOption?.value) {
            case 'codigo':
                return String(negociacion.codigo).includes(searchTerm);
            case 'codigoTesis':
                return String(negociacion.codigoTesis).includes(searchTerm);
            case 'fechaRegistroNegociacion':
                return negociacion.fechaRegistroNegociacion && negociacion.fechaRegistroNegociacion.includes(searchTerm);
            case 'estado':
                return negociacion.estado && negociacion.estado.toLowerCase().includes(searchTerm.toLowerCase());
            default:
                return false;
        }
    });

    return {
        data,
        filteredData,
        agenteExternoData,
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
        handleVerAgenteExterno,
        handleCloseModal,
    };
};