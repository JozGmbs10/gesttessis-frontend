import { useState } from 'react';
import toast from 'react-hot-toast';

interface Option<T> {
    label: string;
    value: T;
}

function useSelect<T>(initialOptions: Option<T>[], maxSelections = Infinity) {
    const [options, setOptions] = useState<Option<T>[]>(initialOptions);
    const [selected, setSelected] = useState<Option<T>[]>([]);

    const handleSelectChange = (newSelected: Option<T>[]) => {
        if (newSelected.length <= maxSelections) {
            setSelected(newSelected);
        } else {
            toast.error(`Solo puedes seleccionar un máximo de ${maxSelections} elementos.`);
        }
    };

    return {
        options,
        selected,
        setOptions,
        handleSelectChange,
    };
}

export default useSelect;
