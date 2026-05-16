import { useState } from "react";
import toast from "react-hot-toast";
import { validateAsignaturaField } from "../validations/asignaturaValidation";
import { createAsignatura } from "../services/asignaturaService";
import { Asignatura } from "../interfaces/asignatura";
import { defaultAsignatura } from "../constants/asignatura";
import { isAlphanumeric, isNumeric } from "../validations/allValidations";

export const useRegistrarAsignatura = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState<Asignatura>(defaultAsignatura);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    /**
     * Maneja el envío del formulario.
     * Valida campos requeridos, verifica errores y realiza la petición POST.
     *
     * @param event Evento del formulario.
     */
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting) return;

        const token = sessionStorage.getItem('token');
        if (!token) {
            toast.error('No se encontró el token de autenticación.');
            return;
        }

        if (!formData.codigo || !formData.nombreDeCurso || !formData.periodoAcademico || !formData.planEstudios
            || !formData.profesor.codigo || !formData.profesor.nombre || !formData.profesor.apellido
        ) {
            toast.error('Por favor, complete todos los campos obligatorios.')
            return;
        }

        if (Object.values(errors).some(error => error !== "")) {
            toast.error("Por favor corrija los errores antes de enviar el formulario.");
            return;
        }

        setIsSubmitting(true);

        const submitPromise = createAsignatura(formData);
        toast.promise(
            submitPromise,
            {
                loading: 'Registrando asignatura...',
                success: 'Asignatura registrada correctamente!',
                error: (err: Error) => err.message || 'Ocurrió un error al registrar la asignatura.',
            }
        ).then(() => {
            handleClear();
        }).finally(() => {
            setIsSubmitting(false);
        });
    }

    /**
    * Limpia el formulario y restablece los errores.
    * También hace scroll hacia el inicio del contenido principal.
    */
    const handleClear = () => {
        setFormData(defaultAsignatura);
        setErrors({});

        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    /**
     * Maneja el cambio de valor en los campos del formulario.
     * Actualiza el estado 'formData' de acuerdo al input modificado.
     *
     * @param event Evento de cambio en el input.
     */
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value, type, checked } = event.target;
        const newValue = type === 'checkbox' ? checked : value;

        // Verificar si el campo pertenece al objeto 'profesor'
        if (id.startsWith('profesor')) {
            const key = id.split('.')[1];
            setFormData(prevState => ({
                ...prevState,
                profesor: {
                    ...prevState.profesor,
                    [key]: newValue
                }
            }));
        } else {
            // Actualizar directamente el campo en formData
            setFormData(prevState => ({
                ...prevState,
                [id]: newValue
            }));
        }

        // Limpiar error asociado al campo modificado
        setErrors(prev => ({ ...prev, [id]: "" }));
    };

    /**
     * Maneja cambios específicos en el campo 'periodoAcademico'.
     * Permite solo números y formatea el valor para insertar un guion.
     *
     * @param event Evento de cambio en el input.
     */
    const handlePeriodoAcademicoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let value = event.target.value.replace(/\D/g, ''); // Filtrar solo números
        if (value.length > 4) {
            value = `${value.slice(0, 4)}-${value.slice(4, 5)}`; // Insertar guion después de los primeros 4 dígitos
        }

        setFormData(prevState => ({
            ...prevState,
            periodoAcademico: value
        }));
    };

    /**
     * Permite únicamente la entrada de números en ciertos inputs.
     *
     * @param event Evento de pulsación de tecla en el input.
     */
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        const char = event.key;
        const fieldId = (event.target as HTMLInputElement).id;

        if (fieldId === "profesor.codigo") {
            if (!isAlphanumeric(char)) {
                event.preventDefault();
            }
        } else {
            if (!isNumeric(char)) {
                event.preventDefault();
            }
        }
    };

    /**
     * Controla el evento onBlur de un input para validar el campo al perder el foco.
     *
     * @param event Evento de pérdida de foco en el input.
     */
    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        const { id, value } = event.target;
        const error = validateAsignaturaField(id, value);
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    return {
        formData,
        errors,
        isSubmitting,
        handleChange,
        handleKeyPress,
        handleBlur,
        handlePeriodoAcademicoChange,
        handleClear,
        handleSubmit,
    };
}