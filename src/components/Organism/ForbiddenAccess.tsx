import React from 'react';
import forbidden403 from '../../img/403-forbidden-access.png';

const ForbiddenAccess: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full bg-gray-100 text-center p-6">
            <img src={forbidden403} alt="Acceso Denegado" className="w-3/4 md:w-2/5 mb-6" />
            <h1 className="text-3xl font-bold text-red-600">Acceso Denegado</h1>
            <p className="text-gray-600 mt-2">No tienes permisos para ver esta página.</p>
            <button className="mt-6 btn my-btn-default" onClick={() => window.history.back()}>
                Regresar
            </button>
        </div>
    );
};

export default ForbiddenAccess;