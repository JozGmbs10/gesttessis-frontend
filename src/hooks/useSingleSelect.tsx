import { useState } from "react";

interface SingleOption<T> {
    label: string;
    value: T;
}

function useSingleSelect<T>(initialOptions: SingleOption<T>[]) {
    const [options, setOptions] = useState<SingleOption<T>[]>(initialOptions);
    const [selected, setSelected] = useState<SingleOption<T> | null>(null);

    const handleSelectChange = (newSelected: SingleOption<T> | null) => {
        setSelected(newSelected);
    };

    return {
        options,
        selected,
        setOptions,
        handleSelectChange,
    };
}

export default useSingleSelect;