import { forwardRef } from "react";
import { capitalizeFirstLetterOfEachWord } from "../../../utils/stringUtils";
import { IdeaPendiente } from "../../../interfaces/idea";

interface UpdateStateIdeaModalProps {
    selectedIdea: IdeaPendiente | undefined;
    selectedState: string | null;
    setSelectedState: (estado: string | null) => void;
    onCancel: () => void;
    onConfirm: () => void;
}

const UpdateStateIdeaModal = forwardRef<HTMLDialogElement, UpdateStateIdeaModalProps>(
    ({ selectedState, setSelectedState, selectedIdea, onCancel, onConfirm }, ref) => {
        const options = ['Aprobada', 'Rechazada'];

        return (
            <dialog ref={ref} className="modal !m-0">
                <div className="modal-box">
                    <h3 className="font-bold text-lg mb-2">¿Aprobar o rechazar Idea?</h3>
                    <div className="text-sm md:text-base text-gray-700 space-y-6">
                        <p className="">
                            Por favor, selecciona el estado que deseas asignar a esta idea. Esta acción no se puede deshacer.
                        </p>
                        <div className="text-gray-500">
                            <div className="flex items-start gap-1">
                                <p className="font-medium text-gray-700">Codigo:</p>
                                <p >{selectedIdea?.codigo || 'N/A'}</p>
                            </div>
                            <div className="flex items-start gap-1">
                                <p className="font-medium text-gray-700">Nombre:</p>
                                <p >{capitalizeFirstLetterOfEachWord(selectedIdea?.nombre) || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {options.map((estado) => (
                                <label
                                    key={estado}
                                    className={`flex items-center p-3 border rounded-lg cursor-pointer 
                                        ${selectedState === estado ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`
                                    }
                                >
                                    <input
                                        type="radio"
                                        name="estado"
                                        value={estado}
                                        checked={selectedState === estado}
                                        onChange={(e) => setSelectedState(e.target.value)}
                                        className="h-4 w-4"
                                    />
                                    <span className={`ml-3  ${selectedState === estado ? 'text-blue-500' : ''}`}>{estado}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <div className="modal-action">
                        <button className="btn" onClick={onCancel}>Cancelar</button>
                        <button className="btn my-btn-primary2" onClick={onConfirm} disabled={!selectedState}>Confirmar</button>
                    </div>
                </div>
            </dialog>
        );
    }
);

export default UpdateStateIdeaModal;