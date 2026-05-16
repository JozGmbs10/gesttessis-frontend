import React, { useEffect } from 'react';

interface PaginationProps {
    activePage: number;
    setActivePage: (page: number) => void;
    totalItems: number;
    itemsPerPage?: number;
}

const Pagination: React.FC<PaginationProps> = ({ activePage, setActivePage, totalItems, itemsPerPage = 10 }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    useEffect(() => {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTo({ top: 0, behavior: 'auto' });
        }
    }, [activePage]); // Solo se ejecuta cuando activePage cambia

    const next = () => {
        if (activePage === totalPages) return;
        setActivePage(activePage + 1);
    };

    const prev = () => {
        if (activePage === 1) return;
        setActivePage(activePage - 1);
    };

    return (
        <div className="flex w-full justify-center items-center gap-4 mt-4">
            <button className={`bg-white h-10 border border-gray-200 flex items-center ${activePage === 1 ? 'my-btn-disabled' : ' hover:bg-gray-200'}`} onClick={prev} disabled={activePage === 1}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
                </svg>
            </button>
            <div className="flex items-center gap-2 ">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setActivePage(i + 1)}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg ${activePage === i + 1 ? 'bg-[var(--button-primary-color)] text-white' : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'}`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
            <button className={`bg-white h-10 border border-gray-200 flex items-center ${activePage === totalPages ? 'my-btn-disabled' : ' hover:bg-gray-200'}`} onClick={next} disabled={activePage === totalPages}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
                </svg>

            </button>
        </div>
    );
};

export default Pagination;