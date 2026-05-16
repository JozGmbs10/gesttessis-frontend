import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { escapeRegExp } from "../validations/allValidations";
import { IdeaPublicacion, IdeasValidadas } from "../interfaces/idea";
import { TesisPublicacion } from "../interfaces/tesis";
import { usePublicacionStore } from "../store/publicacionStore";
import { ApiResponse } from "../interfaces/api";
import { ITEMS_PER_PAGE } from "../constants/allConstants";
import { getTesis } from "../services/tesisService";
import toast from "react-hot-toast";
import { useSearchBar } from "./useSearchBar";
import { useUserStore } from "../store/userStore";

export const usePublicaciones = (mainContainerRef: React.RefObject<HTMLDivElement>) => {
    const navigate = useNavigate();
    const {
        activeTab,
        activePageTesis,
        activePageIdeas,
        loadingTesis,
        loadingIdeas,
        setActiveTab,
        setActivePageTesis,
        setActivePageIdeas,
        setLoadingTesis,
        setLoadingIdeas,
        setScrollPosition,
        setShouldPreserve,
    } = usePublicacionStore();

    const {
        searchTerm,
        selectedOption,
        clearSearch,
        hasErrorOption,
        setSelectedOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
    } = useSearchBar();

    const user = useUserStore((state) => state.user);
    const [tesis, setTesis] = useState<TesisPublicacion[]>([]);
    const [ideas, setIdeas] = useState<IdeaPublicacion[]>([]);
    const [options, setOptions] = useState([
        { label: 'Título', value: 'titulo' },
        { label: 'Autor', value: 'codigoAutores' },
        { label: 'Asesor', value: 'profesores' },
        { label: 'Categoría', value: 'categoria' },
    ]);

    useEffect(() => {
        console.log("Fetching tesis...");
        setLoadingTesis(true);
        const fetchTesis = async () => {
            try {
                const tesis = await getTesis();
                setTesis(tesis);
            } catch (error) {
                toast.error("Error al obtener las tesis.");
                console.error(`Error al obtener las tesis: ${error}`);
            } finally {
                setLoadingTesis(false);
            }
        };

        fetchTesis();
    }, []);

    useEffect(() => {
        if (user?.role !== "AgenteExterno") {
            console.log("Fetching ideas...");
            setLoadingIdeas(true);
            const fetchIdeas = async () => {
                const token = sessionStorage.getItem('token');

                try {
                    const response = await fetch(`${import.meta.env.VITE_API_URL}/i/api/idea/validada`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`,
                        },
                    });

                    const result: IdeasValidadas[] = await response.json();
                    console.log("Ideas obtenidas:", result.length);
                    // Hacer solicitudes de detalles para cada idea validada
                    const detailedIdeas = await Promise.all(
                        result.map(async (ideaItem) => {
                            return await fetchIdeaData(ideaItem._id || '');
                        })
                    );

                    // Filtrar resultados exitosos y eliminar `null`
                    const validIdeas = detailedIdeas
                        .filter((idea): idea is IdeaPublicacion => idea !== null)
                        .filter((idea) => idea.estado.toLowerCase() !== 'rechazada');
                    console.log("Ideas procesadas (sin errores):", validIdeas.length);
                    setIdeas(validIdeas);
                } catch (error) {
                    console.error('Error fetching ideas:', error);
                } finally {
                    setLoadingIdeas(false);
                }
            };

            fetchIdeas();
        }
    }, []);

    const fetchIdeaData = async (id_idea: string): Promise<IdeaPublicacion | null> => {
        const token = sessionStorage.getItem('token');
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/i/api/idea/validada/${id_idea}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error(`Error en la solicitud: ${response.status} - ${response.statusText}`);
            }

            let apiResponse: ApiResponse<IdeaPublicacion>;
            try {
                apiResponse = await response.json();
            } catch (jsonError) {
                throw new Error('Error al parsear la respuesta. Formato de JSON inválido.')
            }

            if (apiResponse.success) {
                return apiResponse.data ?? null;
            } else {
                console.error('Error en la API:', apiResponse.message);
                return null;
            }
        } catch (error) {
            console.error(`Error fetching idea:`, error);
            return null; // Retornar `null` en caso de error para filtrar después.
        }
    };

    // Actualiza las opciones de búsqueda según la pestaña activa
    useEffect(() => {
        if (activeTab) {
            const updatedOptions = [
                { label: 'Título', value: activeTab === 'tesis' ? 'titulo' : 'nombre' },
                { label: 'Autor', value: activeTab === 'tesis' ? 'codigoAutores' : 'codigos_autores' },
                { label: 'Asesor', value: activeTab === 'tesis' ? 'profesores' : 'codigo_profesor' },
                { label: 'Categoría', value: activeTab === 'tesis' ? 'categoria' : 'categorias' },
            ];
            setOptions(updatedOptions);
            if (selectedOption) {
                const newSelectedOption = updatedOptions.find(opt =>
                    opt.label === selectedOption.label
                );
                if (newSelectedOption) {
                    setSelectedOption(newSelectedOption);
                }
            }
        }
    }, [activeTab]);

    // Obtener las cards paginadas
    const paginatedItems = (items: any[], activePage: number) => {
        const startIndex = (activePage - 1) * ITEMS_PER_PAGE;
        return items.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    };

    // Función auxiliar para filtrar elementos según el término de búsqueda y la opción seleccionada
    const filterItems = <T,>(items: T[], field: string, term: string): T[] => {
        const regex = new RegExp(`\\b${escapeRegExp(term.toLowerCase())}`);
        return items.filter((item) => {
            const value = item[field as keyof T];
            return value ? regex.test(String(value).toLowerCase()) : false;
        });
    };

    // Filtrado de tesis e ideas según búsqueda
    const filteredTesis = searchTerm && selectedOption
        ? filterItems(tesis, selectedOption.value, searchTerm)
        : tesis;
    const filteredIdeas = searchTerm && selectedOption
        ? filterItems(ideas, selectedOption.value, searchTerm)
        : ideas;

    const handleCardClick = (tipo: string, codigo: string) => {
        if (mainContainerRef.current) {
            setScrollPosition(mainContainerRef.current.scrollTop);
        }
        setShouldPreserve(true);
        navigate(`../visualizacion/${tipo}/${codigo}`);
    };

    return {
        user,
        activeTab,
        tesis,
        ideas,
        loadingTesis,
        loadingIdeas,
        searchTerm,
        selectedOption,
        options,
        clearSearch,
        hasErrorOption,
        filteredTesis,
        filteredIdeas,
        activePageTesis,
        activePageIdeas,
        setActiveTab,
        setActivePageTesis,
        setActivePageIdeas,
        paginatedItems,
        handleSelectOption,
        handleSearch,
        handleClearComplete,
        handleCardClick,
    };
};
