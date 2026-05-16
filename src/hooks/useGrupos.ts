import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Asignatura } from "../interfaces/asignatura";
import { Alumno } from "../interfaces/alumno";
import { validateAlumnoField } from "../validations/alumnoValidation";
import { createGrupo } from "../services/gruposService";
import { defaultAlumno } from "../constants/alumno";
import { getAsignaturas } from "../services/asignaturaService";

interface FormData {
    alumnos: Alumno[];
}

const initialFormData: FormData = {
    alumnos: [],
};

// Hook para la gestión general del formulario de grupos
export const useGrupos = () => {
    const asignaturaHook = useGruposAsignatura();
    const alumnoHook = useGruposAlumno();
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Maneja el envío del formulario para registrar el grupo.
     * Verifica que se hayan completado todos los campos obligatorios.
     * @param event - Evento de envío del formulario.
     */
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting) return;

        const { selectedAsignatura, selectedSeccion } = asignaturaHook;
        const { formData } = alumnoHook;

        if (formData.alumnos.length === 0 || !selectedAsignatura || !selectedSeccion) {
            toast.error('Por favor, complete todos los campos obligatorios.')
            return;
        }

        const asignaturaId = selectedAsignatura.value.id;
        if (typeof asignaturaId === 'undefined') {
            toast.error('Asignatura no seleccionada.');
            return;
        }

        setIsSubmitting(true);
        console.log("form: ", formData.alumnos)
        const submitPromise = createGrupo(asignaturaId, formData.alumnos);

        toast.promise(
            submitPromise,
            {
                loading: 'Registrando grupo...',
                success: 'Grupo registrado exitosamente!',
                error: (err: Error) => err.message || 'Ocurrió un error al registrar el grupo.',
            }
        ).then(() => {
            handleClear();
        }).finally(() => {
            setIsSubmitting(false);
        });
    };

    /**
     * Limpia todo el formulario y hace scroll hacia arriba.
     */
    const handleClear = () => {
        alumnoHook.resetAlumnosForm();
        asignaturaHook.resetAsignaturaSelections();

        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return {
        ...asignaturaHook,
        ...alumnoHook,
        isSubmitting,
        handleClear,
        handleSubmit,
    };
};

// Hook para la gestión de asignaturas y secciones
const useGruposAsignatura = () => {
    const [asignaturas, setAsignaturas] = useState<Asignatura[]>([]);
    const [asignaturaOptions, setAsignaturaOptions] = useState<{ label: string, value: Asignatura }[]>([]);
    const [selectedAsignatura, setSelectedAsignatura] = useState<{ label: string, value: Asignatura } | null>(null);
    const [seccionesOptions, setSeccionesOptions] = useState<{ label: string, value: string }[]>([]);
    const [selectedSeccion, setSelectedSeccion] = useState<{ label: string, value: string } | null>(null);

    /**
     * Función para mapear asignaturas a opciones para el select,
     * eliminando duplicados por nombre de curso.
     * @param asignaturasData - Lista de asignaturas.
     * @returns Opciones únicas para el selector.
    */
    const mapAsignaturasToOptions = (asignaturasData: Asignatura[]) => {
        const uniqueCourses = new Set();
        return asignaturasData
            .filter(asignatura => {
                if (!uniqueCourses.has(asignatura.nombreDeCurso)) {
                    uniqueCourses.add(asignatura.nombreDeCurso);
                    return true;
                }
                return false;
            })
            .map(asignatura => ({
                label: asignatura.nombreDeCurso.toUpperCase(),
                value: asignatura
            }));
    };

    /**
     * Obtiene las asignaturas desde la API o el cache de sessionStorage.
     */
    useEffect(() => {
        const fetchAsignaturas = async () => {
            const cachedAsignaturas = sessionStorage.getItem('asignaturas');
            if (cachedAsignaturas) {
                // Si ya existen en cache, las usamos directamente
                const asignaturasData: Asignatura[] = JSON.parse(cachedAsignaturas);
                setAsignaturas(asignaturasData);
                setAsignaturaOptions(mapAsignaturasToOptions(asignaturasData));
            } else {
                try {
                    const asignaturas = await getAsignaturas();
                    sessionStorage.setItem('asignaturas', JSON.stringify(asignaturas));
                    setAsignaturas(asignaturas);
                    setAsignaturaOptions(mapAsignaturasToOptions(asignaturas));
                } catch (error) {
                    console.error('Error fetching asignaturas:', error);
                    toast.error("Error al cargar las asignaturas.");
                }
            }
        };

        fetchAsignaturas();
    }, []);

    /**
     * Maneja la selección de una asignatura, filtrando las secciones disponibles para dicha asignatura.
     * @param option - Opción seleccionada del select de asignaturas.
     */
    const handleAsignaturaSelect = useCallback((option: { label: string, value: Asignatura }) => {
        setSelectedAsignatura(option)

        // Filtrar secciones de la asignatura seleccionada (por código)
        const secciones = asignaturas
            .filter(asignatura => asignatura.codigo === option.value.codigo)
            .map(asignatura => ({
                label: `Sección ${asignatura.seccion}`,
                value: asignatura.id as string,
            }));
        
        setSeccionesOptions(secciones);
        setSelectedSeccion(null);
    }, [asignaturas]);

    /**
     * Maneja la selección de una sección.
     * @param option - Opción seleccionada del select de secciones.
     */
    const handleSeccionSelect = useCallback((option: { label: string, value: string }) => {
        setSelectedSeccion(option);
    }, []);

    /**
     * Limpia la selección de asignatura y sección
     */
    const resetAsignaturaSelections = useCallback(() => {
        setSelectedAsignatura(null);
        setSelectedSeccion(null);
    }, []);

    return {
        asignaturaOptions,
        selectedAsignatura,
        seccionesOptions,
        selectedSeccion,
        handleAsignaturaSelect,
        handleSeccionSelect,
        resetAsignaturaSelections,
    };
}

// Hook para la gestión de alumnos del grupo
const useGruposAlumno = () => {
    const [alumnoActual, setAlumnoActual] = useState<Alumno>(defaultAlumno);
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [selectedRows, setSelectedRows] = useState<Alumno[]>([]);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    /**
     * Maneja el cambio en el correo institucional agregando el sufijo "@unmsm.edu.pe".
     * @param event - Evento de cambio en el input.
     */
    const handleCorreoInstitucionalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const correoBase = event.target.value;
        const newCorreoInstitucional = correoBase + '@unmsm.edu.pe';
        setAlumnoActual(prevState => ({
            ...prevState,
            correoInstitucional: newCorreoInstitucional
        }));
    };

    /**
     * Maneja los cambios en los inputs. Si el campo pertenece al alumno (identificado por el prefijo "alumno"),
     * actualiza el estado de alumnoActual; de lo contrario, actualiza el formData.
     * @param event - Evento de cambio en el input.
     */
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value, type, checked } = event.target;
        const newValue = type === 'checkbox' ? checked : value;

        if (id.startsWith('alumno')) {
            const key = id.split('.')[1];
            setAlumnoActual(prevState => ({
                ...prevState,
                [key]: newValue
            }));
        } else {
            setFormData(prevState => ({
                ...prevState,
                [id]: newValue
            }));
        }
        setErrors(prev => ({ ...prev, [id]: "" }));
    };

    /**
     * Permite únicamente la entrada de caracteres numéricos.
     * @param event - Evento de pulsación de tecla.
     */
    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (!/^[0-9]$/.test(event.key)) {
            event.preventDefault();
        }
    };

    /**
     * Maneja el evento onBlur para validar el campo.
     * @param event - Evento de pérdida de foco.
     */
    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        const { id, value } = event.target;
        const error = validateAlumnoField(id, value);
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    /**
     * Agrega el alumnoActual a la lista de alumnos en formData.
     * Valida que los campos obligatorios del alumno estén completos y sin errores.
     */
    const handleAgregarAlumno = () => {
        if (!alumnoActual.codigo || !alumnoActual.nombre || !alumnoActual.apellido || !alumnoActual.correoInstitucional) {
            toast.error('Por favor, complete todos los campos obligatorios del alumno para guardar.');
            return;
        }

        if (Object.values(errors).some(error => error !== "")) {
            toast.error("Por favor corrija los errores del formulario.");
            return;
        }

        setFormData(prevState => ({
            ...prevState,
            alumnos: [...prevState.alumnos, alumnoActual],
        }));

        setAlumnoActual(defaultAlumno);
    };

    /**
     * Elimina de la lista de alumnos aquellos que hayan sido seleccionados.
     */
    const handleEliminarSeleccionados = () => {
        setFormData(prevState => {
            const alumnosActuales = prevState.alumnos.filter(alumno => !selectedRows.includes(alumno));
            return {
                ...prevState,
                alumnos: alumnosActuales,
            };
        });

        setSelectedRows([]);
    };

    /**
     * Limpia el formulario de alumnos y restablece los errores.
     */
    const resetAlumnosForm = useCallback(() => {
        setFormData(initialFormData);
        setErrors({});
        setAlumnoActual(defaultAlumno);
        setSelectedRows([]);
    }, []);

    return {
        alumnoActual,
        formData,
        errors,
        selectedRows,
        setSelectedRows,
        handleChange,
        handleKeyPress,
        handleBlur,
        handleCorreoInstitucionalChange,
        handleAgregarAlumno,
        handleEliminarSeleccionados,
        resetAlumnosForm,
    };
}