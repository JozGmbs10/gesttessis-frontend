import { forwardRef } from "react";

interface ConfirmDeleteModalProps {
    title: string;
    message: string;
    onCancel: () => void;
    onConfirm: () => void;
}

const ConfirmDeleteModal = forwardRef<HTMLDialogElement, ConfirmDeleteModalProps>(
    ({ onCancel, onConfirm, title, message }, ref) => {
        return (
            <dialog ref={ref} className="modal !m-0">
                <div className="modal-box">
                    <h3 className="font-bold text-lg mb-2">
                        {title}
                    </h3>
                    <div className="text-sm md:text-base text-gray-700">
                        <p>{message}</p>
                    </div>
                    <div className="modal-action">
                        <button className="btn" onClick={onCancel}>Cancelar</button>
                        <button className="btn my-btn-delete" onClick={onConfirm}>Eliminar</button>
                    </div>
                </div>
            </dialog>
        );
    }
);

export default ConfirmDeleteModal;