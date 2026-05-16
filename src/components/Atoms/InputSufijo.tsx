import React from 'react';

interface InputSufijoProps {
    id?: string;
    name?: string;
    sufijo: string;
    type: string;
    value?: string;
    placeholder?: string;
    extraClasses?: string;
    extraAtributos?: string;
    disabled?: boolean;
    readOnly?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    errorMessage?: string;
}

const InputSufijo: React.FC<InputSufijoProps> = ({ id, name, sufijo, type, placeholder, value, extraClasses = '', disabled, readOnly, errorMessage, onChange, onBlur }) => {
    let classes = `input border-0 bg-transparent text-black w-full mx-auto focus:outline-none bg-white`;

    // Si el input está en modo readOnly, se aplican estilos adicionales.
    if (readOnly) {
        classes += ' text-gray-600 border-gray-300 cursor-default focus:shadow-none md:focus:shadow-none';
    }

    if (errorMessage) {
        extraClasses += ' campoIncorrecto';
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        // Evitar que el usuario escriba el sufijo
        const inputValue = event.target.value.replace(sufijo, '');
        event.target.value = inputValue;

        // Llamar la función onChange que viene como prop, si está definida
        if (onChange) {
            onChange(event);
        }
    };

    return (
        <div className='w-full relative'>
            <div className={`flex justify-center content-center items-center my-inputSufijo input-bordered divide-x overflow-hidden bg-white ${extraClasses}`}>
                <input id={id} name={name} type={type} placeholder={placeholder}
                    value={value ? value.replace(sufijo, '') : ''}
                    className={classes}
                    onChange={handleChange}
                    onBlur={onBlur}
                    autoComplete="off"
                    disabled={disabled}
                    readOnly={readOnly}
                /><span className="flex items-center justify-center h-full text-gray-600 bg-gray-100 self-center px-2">{sufijo}</span>
            </div>
            {errorMessage && (
                <p className="absolute text-red-500 text-[0.85rem] leading-[1.2rem] mt-1 slide-in-top top-full left-0">{errorMessage}</p>
            )}
        </div>
    )
}

export default InputSufijo;