import { useEffect, useState } from "react";
import { useSearchStore } from "../store/searchStore";

export const useSearchBar = () => {
    const {
        searchTerm: searchTermFromStore,
        selectedOption: selectedOptionFromStore,
        setSearchTerm,
        setSelectedOption,

    } = useSearchStore();

    const [localSearchTerm, setLocalSearchTerm] = useState<string>(searchTermFromStore || "");
    const [localSelectedOption, setLocalSelectedOption] = useState<{ label: string; value: string } | null>(selectedOptionFromStore || null);
    const [clearSearch, setClearSearch] = useState(false);
    const [hasErrorOption, setHasErrorOption] = useState(false);

    // Asegurarte de que los valores de la store se actualicen en el estado local cuando cambian
    useEffect(() => {
        setLocalSearchTerm(searchTermFromStore || "");
        setLocalSelectedOption(selectedOptionFromStore || null);
    }, [searchTermFromStore, selectedOptionFromStore]);

    /**
     * Actualiza el término de búsqueda y marca que se ha seleccionado una opción.
     * @param term - Término de búsqueda ingresado.
     */
    const handleSearch = (term: string) => {
        if (!localSelectedOption) {
            setHasErrorOption(true);
            return;
        }
        setSearchTerm(term); // Actualiza la store con el nuevo valor
        setLocalSearchTerm(term); // Actualiza el estado local
        console.log("Buscando use ", term, localSelectedOption)
    };

    /**
     * Maneja la selección de una opción en la lista de búsqueda.
     * @param option - Opción seleccionada.
     */
    const handleSelectOption = (option: { label: string; value: string }) => {
        console.log(option.value);
        setHasErrorOption(false)
        setSelectedOption(option);
        setLocalSelectedOption(option);
        setClearSearch(true);
        // setLocalSearchTerm('');
        setSearchTerm('');
    };

    /**
     * Restablece la bandera de limpiar búsqueda.
     */
    const handleClearComplete = () => {
        setClearSearch(false);
    };

    return {
        searchTerm: localSearchTerm,
        selectedOption: localSelectedOption,
        clearSearch,
        hasErrorOption,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        setSearchTerm,
        setSelectedOption,
        setClearSearch,
        setHasErrorOption,
    };
}

// Valor booleano

// export const useSearchBar = (useZustandStore = false) => {
//     const searchTerm = useZustandStore ? usePublicacionStore(state => state.searchTerm) : '';
//     const setSearchTerm = useZustandStore ? usePublicacionStore(state => state.setSearchTerm) : (term: string) => {};
//     const [selectedOption, setSelectedOption] = useState<{ label: string; value: string } | undefined>(undefined);
//     const [clearSearch, setClearSearch] = useState(false);
//     const [error, setError] = useState(false);
//     const [hasErrorOption, setHasErrorOption] = useState(false);


//     const handleSearch = (term: string) => {
//         if (!selectedOption) {
//             setHasErrorOption(true)
//             return;
//         }
//         setHasErrorOption(false)
//         setSearchTerm(term);
//         console.log("Buscando ", term, selectedOption)
//     };

//     const handleSelectOption = (option: { label: string; value: string }) => {
//         console.log(option.value)
//         setSelectedOption(option);
//         setClearSearch(true);
//         setSearchTerm('');
//     };

//     const handleClearComplete = () => {
//         setClearSearch(false);
//     };

//     return {
//         searchTerm,
//         selectedOption,
//         clearSearch,
//         hasErrorOption,
//         handleSearch,
//         handleSelectOption,
//         handleClearComplete,
//         setSearchTerm,
//         setSelectedOption,
//         setClearSearch,
//         setHasErrorOption,
//     };
// }


// export const useSearchBar = () => {
//     const [searchTerm, setSearchTerm] = useState<string>(config?.searchTerm || "");
//     const [selectedOption, setSelectedOption] = useState<{ label: string; value: string } | undefined>(undefined);
//     const [clearSearch, setClearSearch] = useState(false);
//     const [error, setError] = useState(false);
//     const [hasErrorOption, setHasErrorOption] = useState(false);

//     const handleSearch = (term: string) => {
//         if (!selectedOption) {
//             setHasErrorOption(true)
//             return;
//         }
//         setHasErrorOption(false)
//         setSearchTerm(term);
//         console.log("Buscando ", term, selectedOption)
//     };

//     const handleSelectOption = (option: { label: string; value: string }) => {
//         console.log(option.value)
//         setSelectedOption(option);
//         setClearSearch(true);
//         setSearchTerm('');
//     };

//     const handleClearComplete = () => {
//         setClearSearch(false);
//     };

//     return {
//         searchTerm,
//         selectedOption,
//         clearSearch,
//         hasErrorOption,
//         handleSearch,
//         handleSelectOption,
//         handleClearComplete,
//         setSearchTerm,
//         setSelectedOption,
//         setClearSearch,
//         setHasErrorOption,
//     };
// }