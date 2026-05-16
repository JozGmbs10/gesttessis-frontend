import React, { useState } from 'react';
import Input from '../../Atoms/Input';

interface ModalRankingProps {
  formData: {
    nota: string;
    palabra: string;
  };
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleKeyUp: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onCancel: () => void;
  onAccept: () => void;
}

const ModalRanking: React.FC<ModalRankingProps> = ({ formData, handleChange, handleKeyUp, onCancel, onAccept }) => {
  const palabrasIniciales = Array.from({ length: 15 }, (_, index) => `Palabra ${index + 1}`);
  const [palabras, setPalabras] = useState<string[]>(palabrasIniciales);
  const [showInput, setShowInput] = useState(false);
  const [nuevaPalabra, setNuevaPalabra] = useState('');

  const agregarPalabra = () => {
    if (nuevaPalabra.trim() !== '') {
      setPalabras([...palabras, nuevaPalabra]);
      setNuevaPalabra('');
      setShowInput(false);
    }
  };

  const eliminarPalabra = (index: number) => {
    const nuevasPalabras = [...palabras];
    nuevasPalabras.splice(index, 1);
    setPalabras(nuevasPalabras);
  };

  const esPalabraInicial = (palabra: string) => palabrasIniciales.includes(palabra);

  return (
    <>
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
        <div className='bg-zinc-300 px-10 py-10 max-w-md mx-auto rounded-md relative'>
          <div className='bg-blue-900 text-white text-center py-3 rounded-t-md'>
            <h2 className='text-lg font-semibold'>Información de tesis</h2>
          </div>
          <div className='mt-6 mb-4'>
            <p className='text-sm font-medium text-gray-700'>De acuerdo a este tema, usted ¿cuánta calificación le pone?</p>
            <div className='flex items-center mt-2'>
              <label htmlFor="1-20" className='block text-sm font-medium text-gray-700 mr-2 w-16'>Nota:</label>
              <Input
                id="1-20"
                name="1-20"
                type="text"
                placeholder="Ingrese una calificación del 1 al 20"
                value={formData.nota}
                onChange={handleChange}
                onKeyUp={handleKeyUp}
                className='mt-1 flex-1 border-2 border-blue-400 focus:border-blue-400'
              />
              <p id="1-20Error" className='absolute inputError mt-1 text-red-600'>Calificación incorrecta.</p>
            </div>
          </div>
          <div className='mb-4 flex flex-col'>
            <p className='block text-sm font-medium text-gray-700 mb-2'>Lista de palabras:</p>
            <div className='overflow-y-auto max-h-32 mb-2 bg-white rounded-md p-2'>
              {palabras.map((palabra, index) => (
                <div key={index} className='flex items-center justify-between mb-1'>
                  <span>{palabra}</span>
                  {!esPalabraInicial(palabra) && (
                    <button
                      type="button"
                      className="ml-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                      onClick={() => eliminarPalabra(index)}
                      style={{ background: 'none', border: 'none' }}
                    >
                      X
                    </button>
                  )}
                </div>
              ))}
            </div>
            {showInput ? (
              <div className='flex items-center mb-2'>
                <Input
                  id="palabra"
                  name="palabra"
                  type="text"
                  placeholder="Ingrese la palabra"
                  value={nuevaPalabra}
                  onChange={(e) => setNuevaPalabra(e.target.value)}
                  className='mt-1 flex-1 border-2 border-blue-400 focus:border-blue-400'
                />
                <button
                  type="button"
                  className="ml-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md"
                  onClick={agregarPalabra}
                >
                  Agregar
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="mb-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md"
                onClick={() => setShowInput(true)}
              >
                Agregar palabra
              </button>
            )}
          </div>
          <div className='flex justify-center mt-6'>
            <button
              type="button"
              className="mr-4 px-2 py-1 text-gray-500 hover:text-gray-700 focus:outline-none"
              onClick={onCancel}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="px-2 py-1 text-white bg-blue-500 hover:bg-blue-600 font-semibold rounded-md"
              onClick={onAccept}
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalRanking;
