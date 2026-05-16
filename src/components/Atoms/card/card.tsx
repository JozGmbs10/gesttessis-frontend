import React from 'react';
import { getEstadoColor } from '../../../utils/allUtils';
import { capitalizeFirstLetter } from '../../../utils/stringUtils';

interface CardProps {
  titulo: string;
  resumen: string;
  autor?: string;
  asesor?: string;
  categoria?: string;
  subcategoria?: string;
  estado: string;
  fechaPublicacion: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ titulo, resumen, autor, asesor, categoria, estado, fechaPublicacion, onClick }) => {
  return (
    <div
      className="card bg-white border overflow-hidden p-0 gap-0 cursor-pointer 
                transition ease-out duration-300 hover:shadow-lg hover:bg-white hover:scale-x-[1.01]
                md:flex md:flex-row "
      onClick={onClick}
    >
      <div className='w-full p-4 text-black flex flex-col space-y-2'>
        <h2 className="font-semibold text-lg line-clamp-2 mb-2"  >{titulo}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 text-sm text-gray-500">
          <div className='flex'>
            <p className='font-semibold text-gray-700'>Autor:</p>{'\u00A0'}
            {autor}
          </div>
          <div className='flex'>
            <p className='font-semibold text-gray-700'>Asesor:</p>{'\u00A0'}
            {asesor}
          </div>
          <div className='flex'>
            <p className='font-semibold text-gray-700'>Categoria:</p>{'\u00A0'}
            <p className='line-clamp-2'> {categoria}</p>
          </div>
        </div>
        <p className='line-clamp-2 text-gray-700 text-sm'>{resumen}</p>
        <div className='flex items-center justify-between select-none'>
          <div className={`flex min-w-16 px-2 py-1 justify-center rounded-xl text-xs font-semibold ${getEstadoColor(estado)}`}>
            {capitalizeFirstLetter(estado)}
          </div>
          <p className='flex justify-end text-gray-400 text-sm'>{fechaPublicacion}</p>
        </div>
      </div>
    </div>
  )
}

export default Card;
