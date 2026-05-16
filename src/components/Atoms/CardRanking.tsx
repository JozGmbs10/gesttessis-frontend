import React from 'react';
import { getEstadoColor } from '../../utils/allUtils';
import { capitalizeFirstLetter } from '../../utils/stringUtils';

interface CardProps {
    titulo: string;
    posicion: string;
    codigo?: string;
    categoria?: string;
    subcategoria?: string;
    estado: string;
    nota_sistema?: string;
    tipo: 'tesis' | 'ideas';
    onClick?: () => void;
    onCalificar: (id: string) => void;
}

const CardRanking: React.FC<CardProps> = ({ titulo, posicion, codigo, categoria, subcategoria, estado, tipo, nota_sistema, onClick, onCalificar }) => {

    return (
        <div className="card bg-base-100 hover:shadow-lg transition-shadow duration-300 ">
            <div className="flex flex-col bg-white p- gap-0 rounded-2xl overflow-hidden border ">
                {/* Header */}
                <div className='flex justify-between items-center p-4 gap-4 rounded-tl-lg rounded-tr-lg border-b-[1px] bg-slate-100'>
                    <div className='flex justify-center min-w-12 rounded-xl bg-black max-h-6'>
                        <p className='text-slate-100 font-semibold'>#{posicion}</p>
                    </div>
                    <h2 className="grow text-black font-semibold line-clamp-3 cursor-pointer hover:text-[#4B4EFD]" onClick={onClick} >{titulo}</h2>
                </div>

                {/* Body */}
                {/* Pantallas md+ */}
                <div className='hidden md:flex w-full p-4 gap-4 divide-x-2 divide-dashed'>
                    <div className='flex flex-col justify-center items-center w-32 select-none'>
                        <div className='font-bold text-2xl mb-3'>
                            {nota_sistema}
                        </div>
                        <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center ${getEstadoColor(estado)}`}>
                            {capitalizeFirstLetter(estado)}
                        </div>
                    </div>
                    <div className="flex-1 p-4 text-sm grid grid-cols-[20%_40%_40%] text-gray-500">
                        <div>
                            <p className='font-semibold text-gray-700'>Código</p>
                            {codigo}
                        </div>
                        <div>
                            <p className='font-semibold text-gray-700'>Categorías</p>
                            <p className='line-clamp-2'> {categoria}</p>
                        </div>
                        <div>
                            <p className='font-semibold text-gray-700'>Subcategorías</p>
                            <p className='line-clamp-2'> {subcategoria}</p>
                        </div>
                    </div>
                    {tipo === 'tesis' && (
                        <div className='flex justify-center items-center'>
                            <button type="button" className="btn my-btn-primary w-20  ml-4" onClick={() => onCalificar(codigo || '')}
                                disabled={!codigo} >Calificar</button>
                        </div>
                    )}
                </div>

                {/* Pantallas md- */}
                <div className='flex md:hidden flex-col w-full px-4 divide-y-2 divide-dashed'>
                    <div className="py-4 text-sm text-gray-500">
                        <div className='flex'>
                            <p className='font-semibold text-gray-700'>Código:</p>{'\u00A0'} 
                            {codigo}
                        </div>
                        <div className='flex'>
                            <p className='font-semibold text-gray-700'>Categorías:</p>{'\u00A0'}
                            <p className='line-clamp-2'> {categoria}</p>
                        </div>
                        <div className='flex'>
                            <p className='font-semibold text-gray-700'>Subcategorías:</p>{'\u00A0'}
                            <p className='line-clamp-2'> {subcategoria}</p>
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center py-4 w-full select-none'>
                        <div className='font-bold text-2xl mb-3'>
                            {nota_sistema}
                        </div>
                        <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold text-center ${getEstadoColor(estado)}`}>
                            {capitalizeFirstLetter(estado)}
                        </div>
                        
                    </div>
                    {tipo === 'tesis' && (
                        <div className='flex justify-center items-center py-4'>
                            <button type="button" className="btn my-btn-primary w-20" onClick={() => onCalificar(codigo || '')}
                                disabled={!codigo} >Calificar</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CardRanking;