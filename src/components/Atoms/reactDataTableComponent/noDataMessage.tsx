interface NoDataMessageProps {
    subTitulo?: string;
}

const NoDataMessage: React.FC<NoDataMessageProps> = ({ subTitulo }) => (
    <div className="p-4 text-center text-gray-500">
        <p className="text-lg font-semibold">No hay registros disponibles</p>
        {subTitulo && (
            <p className="mt-2">{subTitulo}</p>
        )}
    </div>
);

export default NoDataMessage;

//Puedes agregar nuevos registros desde el formulario superior.