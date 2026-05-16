import OptionsList from "../Atoms/optionsList/OptionsList";
import Search from "../Atoms/search";

interface SearchBarProps {
  value?: string;
  options: { label: string; value: string }[];
  selectedOption: { label: string; value: string } | null;
  error: boolean;
  clearSearch: boolean;
  onSelectOption: (option: { label: string; value: string }) => void;
  onSearch: (term: string) => void;
  onClearComplete: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  options,
  selectedOption,
  error,
  clearSearch,
  onSelectOption,
  onSearch,
  onClearComplete,
}) => {
  return (
    <div className="flex flex-col w-full md:flex-row gap-4">
      <OptionsList
        options={options}
        placeholder="Busqueda por..."
        extraClasses="w-full md:max-w-xs"
        error={error}
        onChange={onSelectOption}
        value={selectedOption}
      />
      <Search
        value={value}
        clearSearch={clearSearch}
        selectedOption={selectedOption?.label}
        onSearch={onSearch}
        onClearComplete={onClearComplete}
        extraClasses="col-span-2"
      />
    </div>
  );
};

export default SearchBar;
