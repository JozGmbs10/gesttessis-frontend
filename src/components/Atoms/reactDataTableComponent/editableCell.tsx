import React, { useState } from 'react';

interface EditableCellProps {
    value: string | number;
    onChange: (newValue: string) => void;
    
}

const EditableCell: React.FC<EditableCellProps> = ({ value, onChange }) => {
    const [inputValue, setInputValue] = useState(value);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        onChange(e.target.value);
    };

    return (
        <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            className="rounded text-sm py-2 w-full my-editableCell" 
        />
    );
};

export default EditableCell;
