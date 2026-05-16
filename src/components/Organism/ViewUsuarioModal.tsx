import { forwardRef } from "react";
import { AgenteExterno, Intermediario } from "../../interfaces/intermediario";
import { capitalizeFirstLetterOfEachWord } from "../../utils/stringUtils";

interface ViewUsuarioModalProps {
    title: string;
    usuarioData: Intermediario | AgenteExterno | undefined;
    onClose: () => void;
}

const ViewUsuarioModal = forwardRef<HTMLDialogElement, ViewUsuarioModalProps>(
    ({ title, usuarioData, onClose }, ref) => {
        return (
            <dialog ref={ref} id="modal-informacion-negociante" className="modal !m-0">
                <div className="modal-box space-y-4">
                    <h3 className="font-bold text-lg text-center">{title}</h3>
                    <div className="text-sm md:text-base text-gray-500 space-y-2">
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Nombre de usuario:</p>
                            <p >{usuarioData?.nombreUsuario || 'N/A'}</p>
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Nombre:</p>
                            {/* <p >{capitalizeFirstLetterOfEachWord(usuarioData?.nombre)} {capitalizeFirstLetterOfEachWord(usuarioData?.apellido)}</p> */}
                            <p >{capitalizeFirstLetterOfEachWord(usuarioData?.nombre)}</p>
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Código:</p>
                            <p >{usuarioData?.codigo || 'N/A'}</p>
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Organización:</p>
                            <p >{usuarioData?.organizacion || 'N/A'}</p>
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Correo electrónico:</p>
                            {/* <p >{usuarioData?.correo || 'N/A'}</p> */}
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="font-medium text-gray-700">Contacto:</p>
                            <p >{usuarioData?.contacto || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="modal-action justify-center">
                        <button type="button" className="btn my-btn-delete" onClick={onClose} >Cerrar</button>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button onClick={onClose}>✕</button>
                </form>
            </dialog>
        );
    }
);

export default ViewUsuarioModal;