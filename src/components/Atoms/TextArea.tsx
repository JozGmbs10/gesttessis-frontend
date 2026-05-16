import React from 'react';

interface TextAreaProps {
    id?: string;
    name?: string;
    value?: string | string[];
    placeholder: string;
    rows: number;
    extraClasses?: string;
    extraAtributos?: string;
    disabled?: boolean;
    readOnly?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onKeyPress?: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

const TextArea: React.FC<TextAreaProps> = ({ id, name, placeholder, value, rows, extraClasses = '', disabled, readOnly, onChange, onKeyPress}) => {
    let classes = `mytextarea input-bordered bg-white text-black w-full mx-auto focus:border-1 focus:border-transparent focus:outline-offset-0 focus:outline-2 focus:outline-[#93C3FD] ${extraClasses}`;

    // Si el input está en modo readOnly, se aplican estilos adicionales.
    if (readOnly) {
        classes += ' text-gray-600 border-gray-300 cursor-default focus:shadow-none md:focus:shadow-none';
    }

    return <textarea id={id} name={name} placeholder={placeholder} value={value} rows={rows} className={classes} onChange={onChange} onKeyPress={onKeyPress} disabled={disabled} readOnly={readOnly}/>;
}

export default TextArea;