import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface PublicacionStore {
    activeTab: "tesis" | "ideas";
    activePageTesis: number;
    activePageIdeas: number;
    loadingTesis: boolean;
    loadingIdeas: boolean;
    scrollPosition: number;
    shouldPreserve: boolean;
    setActiveTab: (tab: "tesis" | "ideas") => void;
    setActivePageTesis: (page: number) => void;
    setActivePageIdeas: (page: number) => void;
    setLoadingTesis: (loading: boolean) => void;
    setLoadingIdeas: (loading: boolean) => void;
    setScrollPosition: (scroll: number) => void;
    setShouldPreserve: (value: boolean) => void;
    reset: () => void;
};

export const usePublicacionStore = create<PublicacionStore>()(
    persist(
        (set) => ({
            activeTab: 'tesis',
            activePageTesis: 1,
            activePageIdeas: 1,
            loadingTesis: true,
            loadingIdeas: true,
            scrollPosition: 0,
            shouldPreserve: false,
            setActiveTab: (tab) => set({ activeTab: tab }),
            setActivePageTesis: (page) => set({ activePageTesis: page }),
            setActivePageIdeas: (page) => set({ activePageIdeas: page }),
            setLoadingTesis: (loading) => set({ loadingTesis: loading }),
            setLoadingIdeas: (loading) => set({ loadingIdeas: loading }),
            setScrollPosition: (scroll) => set({ scrollPosition: scroll }),
            setShouldPreserve: (value) => set({ shouldPreserve: value }),
            reset: () => set({
                activeTab: 'tesis',
                activePageTesis: 1,
                activePageIdeas: 1,
                loadingTesis: true,
                loadingIdeas: true,
                scrollPosition: 0,
                shouldPreserve: false,
            }),
        }),
        {
            name: 'publicacion-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);