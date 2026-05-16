import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface SearchStore {
    searchTerm: string;
    selectedOption?: { label: string; value: string };
    clearSearch: boolean;
    hasErrorOption: boolean;
    setSearchTerm: (term: string) => void;
    setSelectedOption: (option?: { label: string; value: string }) => void;
    setClearSearch: (clear: boolean) => void;
    setHasErrorOption: (error: boolean) => void;
    resetSearchState: () => void;
}

export const useSearchStore = create<SearchStore>()(
    persist(
        (set) => ({
            searchTerm: '',
            selectedOption: undefined,
            clearSearch: false,
            hasErrorOption: false,
            setSearchTerm: (term) => set({ searchTerm: term }),
            setSelectedOption: (option) => set({ selectedOption: option }),
            setClearSearch: (clear) => set({ clearSearch: clear }),
            setHasErrorOption: (error) => set({ hasErrorOption: error }),
            resetSearchState: () => set({
                searchTerm: '',
                selectedOption: undefined,
                clearSearch: false,
                hasErrorOption: false,
            }),
        }),
        {
            name: 'search-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
