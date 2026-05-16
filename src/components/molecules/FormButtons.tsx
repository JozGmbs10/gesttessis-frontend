interface FormButtonsProps {
    onClear: () => void;
    isSubmitting: boolean;
    clearButtonText?: string;
    submitButtonText?: string;
}

const FormButtons: React.FC<FormButtonsProps> = ({ onClear, isSubmitting, clearButtonText = 'Limpiar', submitButtonText = 'Registrar' }) => {
    return (
        <div className='flex flex-col gap-4 justify-end md:flex-row md:gap-8'>
            <button type="button" onClick={onClear} className="btn my-btn-secundary w-full md:w-52">
                {clearButtonText}
            </button>
            <button type="submit" className="btn my-btn-primary w-full md:w-52" disabled={isSubmitting}>
                {isSubmitting ? (
                    <span className="loading loading-dots loading-md text-[var(--button-primary-color)]"></span>
                ) : (
                    submitButtonText
                )}
            </button>
        </div>
    );
};

export default FormButtons;