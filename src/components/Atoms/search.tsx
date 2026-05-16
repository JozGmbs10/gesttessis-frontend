import React, { useEffect, useState } from 'react';

interface SearchProps {
	value?: string;
	extraClasses?: string;
	clearSearch: boolean;
	selectedOption?: string;
	onSearch: (term: string) => void;
	onClearComplete?: () => void;
}

const Search: React.FC<SearchProps> = ({ value = '', extraClasses = '', clearSearch, selectedOption, onSearch, onClearComplete = () => { } }) => {
	const [searchTerm, setSearchTerm] = useState(value);
	const [isSearchActive, setIsSearchActive] = useState(false);

	useEffect(() => {
		if (clearSearch) {
			setSearchTerm('');
			onClearComplete();
			setIsSearchActive(false);
		}
	}, [clearSearch, onClearComplete]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchTerm(e.target.value)
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			event.currentTarget.blur(); // Cierra el teclado
			onSearch(searchTerm);
			setIsSearchActive(false);
			if (!selectedOption || searchTerm.trim().length === 0) return;
			setIsSearchActive(true);
		}
	};

	const handleButtonClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
		event.currentTarget.blur();
		if (isSearchActive) {
			setSearchTerm('');
			onSearch('');
			onClearComplete();
			setIsSearchActive(false);
		} else {
			onSearch(searchTerm);
			if (!selectedOption || searchTerm.trim().length === 0) return;
			setIsSearchActive(true);
		}
	}

	return (
		<div className={`myinput input-bordered bg-white flex items-center gap-2 w-full mx-auto pr-0 ${extraClasses}`}>
			<input
				type='text'
				className="w-full py-2 bg-white text-black border-none focus:outline-none"
				placeholder="Buscar"
				value={searchTerm}
				onChange={handleInputChange}
				onKeyDown={handleKeyDown}
				enterKeyHint="search"
			/>

			<button
				type="button"
				className="flex justify-center items-center px-4 bg-transparent"
				onClick={handleButtonClick}
			>
				<span className='w-6 h-6'>
					{/* Search Icon */}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						strokeWidth={2.5}
						stroke="#5f5f5f"
						className={`absolute size-6 transition-all duration-500 ease-in-out transform ${isSearchActive ? 'opacity-0 scale-0 rotate-180' : 'opacity-100 scale-100 rotate-0'}`}
					>
						<path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
					</svg>

					{/* Close Icon */}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						strokeWidth={2.5}
						stroke="#5f5f5f"
						className={`absolute size-6 transition-all duration-500 ease-in-out transform ${isSearchActive ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-180'}`}
					>
						<path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
					</svg>
				</span>
			</button>
		</div>
	);
};

export default Search;