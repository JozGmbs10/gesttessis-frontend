import { useEffect, useState } from "react";
import { getUserCodeFromToken } from "../utils/decodeToken";
import { isAlphanumeric, isNumeric } from "../validations/allValidations";
import { IdeaSeparada, IdeaUsada } from "../interfaces/idea";
import toast from "react-hot-toast";
import { validateSeguimientoIdeaField } from "../validations/seguimientoIdeaValidation";
import { createIdeaUsada, getIdeasSeparadasByCodigoAlumno } from "../services/ideasService";
import { defaultIdeaUsada } from "../constants/idea";

export const useSeguimientoIdea = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [ideasSeparadasOptions, setIdeasSeparadasOptions] = useState<{ label: string, value: IdeaSeparada }[]>([]);
    const [selectedIdeaSeparada, setSelectedIdeaSeparada] = useState<{ label: string, value: IdeaSeparada } | null>(null);
    const [formDataNewIdea, setFormDataNewIdea] = useState<IdeaUsada>(defaultIdeaUsada);

    useEffect(() => {
        const fetchIdeas = async () => {
            const token = sessionStorage.getItem('token');
            if (token) {
                const codigoAlumno = getUserCodeFromToken(token);

                try {
                    const ideas = await getIdeasSeparadasByCodigoAlumno(codigoAlumno);
                    const mappedIdeas = ideas.map((idea) => ({
                        label: idea.codigo,
                        value: idea,
                    }));

                    setIdeasSeparadasOptions(mappedIdeas);
                } catch (error) {
                    toast.error("Error al obtener las ideas.");
                    console.error(`Error al obtener las ideas: ${error}`);
                }
            }
        };

        fetchIdeas();
    }, []);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting) return;

        if (formDataNewIdea.codigo_autor_actual.length === 0 ||
            !formDataNewIdea._id_separada ||
            !formDataNewIdea.codigo_asignatura ||
            !formDataNewIdea.codigo_profesor ||
            !formDataNewIdea.seccion
        ) {
            toast.error('Por favor, complete todos los campos obligatorios.')
            return;
        }

        if (Object.values(errors).some(error => error !== "")) {
            toast.error("Por favor corrija los errores antes de enviar el formulario.");
            return;
        }

        setIsSubmitting(true);

        const submitPromise = createIdeaUsada(formDataNewIdea);
        toast.promise(
            submitPromise,
            {
                loading: 'Actualizando idea...',
                success: `Idea actualizada correctamente!`,
                error: (err: Error) => err.message || 'Ocurrió un error al actualizar la idea.',
            }
        ).finally(() => {
            setIsSubmitting(false);
        });
    }

    const handleClear = () => {
        setFormDataNewIdea(defaultIdeaUsada);
        setSelectedIdeaSeparada(null);
        setErrors({});

        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Utilizar directamente el handleSelectChange del hook
    const handleSelectIdea = (selectedOption: { label: string, value: IdeaSeparada } | null) => {
        setSelectedIdeaSeparada(selectedOption);

        setFormDataNewIdea(prevState => ({
            ...prevState,
            _id_separada: selectedOption?.value.reservacion._id || "",
        }));
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = event.target;

        if (id === 'codigo_autor_actual') {
            const formattedValue = formatCodigoAutor(value);

            setFormDataNewIdea({
                ...formDataNewIdea,
                codigo_autor_actual: formattedValue,
            });
        } else {
            setFormDataNewIdea({
                ...formDataNewIdea,
                [id]: value,
            });
        }
        setErrors(prev => ({ ...prev, [id]: "" }));
    };

    const handleTextAreaChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        if (name === "nombre_actual") {
            if (value.length <= 140) { // Verifica si la longitud es menor o igual a 140
                setFormDataNewIdea(prevState => ({
                    ...prevState,
                    nombre_actual: value
                }));
            }
        } else if (name === "objetivo_actual") {
            if (value.length <= 140) { // Verifica si la longitud es menor o igual a 140
                setFormDataNewIdea(prevState => ({
                    ...prevState,
                    objetivo_actual: value
                }));
            }
        } else {
            setFormDataNewIdea(prevState => ({
                ...prevState,
                reporte_final: value
            }));
        }
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        const char = event.key;
        const fieldId = (event.target as HTMLInputElement).id;

        if (fieldId === 'codigo_asignatura') {
            if (!isNumeric(char)) {
                event.preventDefault();
            }
        } else if (fieldId === 'codigo_profesor') {
            if (!isAlphanumeric(char)) {
                event.preventDefault();
            }
        }
    };

    /**
     * Maneja el evento onBlur para validar el campo.
     * @param event - Evento de pérdida de foco.
     */
    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        const { id, value } = event.target;
        let error = "";

        if (id === 'codigo_autor_actual') {
            error = validateSeguimientoIdeaField(id, formDataNewIdea.codigo_autor_actual);
        } else {
            error = validateSeguimientoIdeaField(id, value);
        }
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    const formatCodigoAutor = (value: string): string[] => {
        // Eliminar cualquier carácter que no sea numérico
        const cleanedValue = value.replace(/\D/g, '');

        // Limitar a un máximo de 16 dígitos (2 bloques de 8 dígitos)
        const limitedValue = cleanedValue.slice(0, 16);

        // Dividir el valor en bloques de 8 dígitos
        const blocks = [];
        for (let i = 0; i < limitedValue.length; i += 8) {
            blocks.push(limitedValue.slice(i, i + 8));
        }

        // Unir los bloques
        return blocks.slice(0, 2);
    };

    return {
        ideasSeparadasOptions,
        selectedIdeaSeparada,
        formDataNewIdea,
        errors,
        isSubmitting,
        handleSelectIdea,
        handleChange,
        handleTextAreaChange,
        handleKeyPress,
        handleBlur,
        handleClear,
        handleSubmit,
    };
};
