import { useState, useRef, useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import { ArrowRenderer } from '../../../utils/multiSelectStyles';
import './OptionsList.css';

interface Option<T> {
  label: string;
  value: T;
}

interface OptionsListProps<T> {
  id?: string;
  name?: string;
  options: Option<T>[];
  value: Option<T> | null; // Para manejo de selección única
  placeholder: string;
  extraClasses?: string;
  extraClassesIn?: string;
  error?: boolean;
  expandDirection?: 'up' | 'down';
  onChange: (option: Option<T>) => void; // Callback al seleccionar una opción
}

const OptionsList = <T,>({
  id,
  placeholder,
  options,
  value,
  extraClasses = '',
  extraClassesIn = '',
  error = false,
  expandDirection = 'down',
  onChange,
}: OptionsListProps<T>) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const [, setIsFocused] = useState<boolean>(false);
  const optionsListRef = useRef<HTMLDivElement>(null);
  const ulRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (optionsListRef.current && !optionsListRef.current.contains(event.target as Node)) {
        setShowOptions(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleOptions = () => {
    setShowOptions(!showOptions);
  };

  const handleOptionClick = (option: Option<T>) => {
    setShowOptions(false);
    setIsFocused(false)
    if (onChange) {
      onChange(option);
    }
  };

  const handleFocus = () => {
    setIsFocused(true); // El campo obtiene foco
  };

  const handleBlur = () => {
    setIsFocused(false); // El campo pierde foco
  };

  const displayLabel = value ? value.label : placeholder;
  const transitionClassNames = expandDirection === 'up' ? 'options-list-up' : 'options-list';

  return (
    <div ref={optionsListRef} className={`relative w-full mx-auto text-black ${extraClasses}`}>
      <div
        id={id}
        tabIndex={0}
        className={`flex bg-white items-center gap-2 w-full mx-auto campo-main input-bordered ${extraClassesIn} ${error ? 'campoIncorrecto' : ''} `}
        onClick={toggleOptions}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <span className={[displayLabel === placeholder ? 'text-gray-400' : 'text-black', 'mr-1 w-full text-nowrap truncate'].join(' ')}>
          {displayLabel}
        </span>
        <ArrowRenderer expanded={showOptions} />
      </div>
      <CSSTransition in={showOptions} timeout={200} classNames={transitionClassNames} unmountOnExit nodeRef={ulRef}>
        <ul ref={ulRef} className={`absolute left-0 w-full bg-white border rounded-lg py-1 z-50 max-h-56 overflow-y-auto shadow-lg ${expandDirection === 'up' ? 'bottom-full mb-2' : 'mt-2'}`}>
          {options.length === 0 ? (
            <li className="text-center text-gray-500 py-2">Sin opciones</li>
          ) : (
            options.map((option, index) => (
              <li
                key={index}
                className="hover:bg-gray-200 item-list"
                onClick={() => handleOptionClick(option)}
              >
                {option.label}
              </li>
            ))
          )}
        </ul>
      </CSSTransition>
    </div>
  );
};

export default OptionsList;
