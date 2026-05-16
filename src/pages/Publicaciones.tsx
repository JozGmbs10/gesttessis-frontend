import TabsTesisIdeas from "../components/molecules/TabsTesisIdeas";
import PublicacionesList from "../components/molecules/publicaciones/PublicacionesList";
import { usePublicaciones } from "../hooks/usePublicaciones";
import SearchBar from "../components/molecules/SearchBar";

interface PublicacionesProps {
    mainContainerRef: React.RefObject<HTMLDivElement>;
}

const Publicaciones: React.FC<PublicacionesProps> = ({ mainContainerRef }) => {
    const {
        user,
        activeTab,
        tesis,
        ideas,
        loadingTesis,
        loadingIdeas,
        filteredTesis,
        filteredIdeas,
        searchTerm,
        selectedOption,
        options,
        clearSearch,
        hasErrorOption,
        activePageTesis,
        activePageIdeas,
        setActiveTab,
        setActivePageTesis,
        setActivePageIdeas,
        paginatedItems,
        handleSearch,
        handleSelectOption,
        handleClearComplete,
        handleCardClick
    } = usePublicaciones(mainContainerRef);

    return (
        <div className="flex flex-col justify-start items-center w-full h-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
            <h1 className='text-4xl font-bold text-black items-start'>SOLRASAN</h1>
            <SearchBar
                value={searchTerm}
                options={options}
                selectedOption={selectedOption}
                error={hasErrorOption}
                clearSearch={clearSearch}
                onSelectOption={handleSelectOption}
                onSearch={handleSearch}
                onClearComplete={handleClearComplete}
            />
            {user?.role !== "AgenteExterno" && (
                <TabsTesisIdeas
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
            )}
            <PublicacionesList
                activeTab={activeTab}
                loadingTesis={loadingTesis}
                loadingIdeas={loadingIdeas}
                tesis={tesis}
                ideas={ideas}
                searchTerm={searchTerm}
                paginatedItems={paginatedItems}
                filteredTesis={filteredTesis}
                filteredIdeas={filteredIdeas}
                activePageTesis={activePageTesis}
                activePageIdeas={activePageIdeas}
                setActivePageTesis={setActivePageTesis}
                setActivePageIdeas={setActivePageIdeas}
                onCardClick={handleCardClick}
            />

        </div>
    );
};
export default Publicaciones;