import React from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: string;
    onSubmit?: () => void;
    submitText?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, content, onSubmit, submitText }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-11/12 max-w-md p-6">
                <h2 className="text-2xl font-bold mb-4">{title}</h2>
                <p className="mb-6">{content}</p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onClose}
                        className="btn my-btn-delete"
                    >
                        Cerrar
                    </button>
                    {onSubmit && submitText && (
                        <button
                            onClick={onSubmit}
                            className="btn my-btn-primary2"
                        >
                            {submitText}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;
