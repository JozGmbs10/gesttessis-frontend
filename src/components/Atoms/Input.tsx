import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    errorMessage?: string;
}

const Input: React.FC<InputProps> = ({ className, errorMessage, ...rest}) => {
    let combinedClasses = `${className} input input-bordered bg-white text-black w-full mx-auto focus:border-1 focus:border-transparent focus:outline-offset-0 focus:outline-2 focus:outline-[#93C3FD]`;

    // Si el input está en modo readOnly, se aplican estilos adicionales.
    // if (readOnly) {
    //     classes += ' text-gray-600 border-gray-300 cursor-default focus:shadow-none md:focus:shadow-none';
    // }

    if (errorMessage) {
        combinedClasses += ' campoIncorrecto';
    }
    
    return (
        <div className='relative w-full'>
            <input
                className={combinedClasses}
                autoComplete="off" 
                {...rest}
            />
            {errorMessage && (
                <p className="absolute text-red-500 text-[0.83rem] leading-[1rem] mt-1 slide-in-top top-full left-0">{errorMessage}</p>
            )}
        </div>
    )
}

export default Input;
