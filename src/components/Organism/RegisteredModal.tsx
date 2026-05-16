import { forwardRef } from "react";

interface RegisteredModalProps {
    onContinue: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const RegisteredModal = forwardRef<HTMLDialogElement, RegisteredModalProps>(
    ({ onContinue }, ref) => {
        return (
            <dialog ref={ref} className="modal !m-0">
                <div className="modal-box">
                    <h3 className="font-bold text-lg mb-2">
                        ¡Registro exitoso!
                    </h3>
                    <div className="text-sm md:text-base text-gray-700">
                        <p>Gracias por registrarte. Por favor, inicia sesión para comenzar.</p>
                    </div>
                    <div className="modal-action">
                        <button className="btn" onClick={onContinue}>Continuar</button>
                    </div>
                </div>
            </dialog>
        );
    }
);

export default RegisteredModal;