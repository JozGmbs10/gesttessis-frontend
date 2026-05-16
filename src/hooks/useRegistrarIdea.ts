import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Asignatura } from "../interfaces/asignatura";
import { IdeaCreacion } from "../interfaces/idea";
import { getUserCodeFromToken, getUserForSubject } from "../utils/decodeToken";
import { defaultIdeaCreacion } from "../constants/idea";
import { getAsignaturasByProfesor } from "../services/asignaturaService";
import { Categoria, SubCategoria } from "../interfaces/categoria";
import { getCategorias } from "../services/categoriaService";
import { createIdeaRegistrada } from "../services/ideasService";

interface AsignaturasEstructura {
    [nombreCurso: string]: {
        codigo: string;
        secciones: {
            [seccion: number]: {
                tieneGrupos: boolean;
                grupos: Array<string[]>; // Array de arrays de códigos
            };
        };
    };
}

export const useRegistrarIdea = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [dataProfesor, setDataProfesor] = useState<any>(null);
    const [asignaturas, setAsignaturas] = useState<AsignaturasEstructura>({});
    const [selectedCurso, setSelectedCurso] = useState<{ label: string, value: string } | null>(null);
    const [selectedSeccion, setSelectedSeccion] = useState<{ label: string, value: string } | null>(null);
    const [selectedGrupo, setSelectedGrupo] = useState<{ label: string, value: string } | null>(null);
    const [categoriasOptions, setCategoriasOptions] = useState<{ label: string, value: Categoria }[]>([]);
    const [selectedCategorias, setSelectedCategorias] = useState<{ label: string, value: Categoria }[]>([]);
    const [subCategoriasOptions, setSubCategoriasOptions] = useState<{ label: string, value: SubCategoria }[]>([]);
    const [selectedSubCategorias, setSelectedSubCategorias] = useState<{ label: string, value: SubCategoria }[]>([]);
    const [formData, setFormData] = useState<IdeaCreacion>(defaultIdeaCreacion);

    // Procesar las asignaturas incluyendo manejo de grupos nulos
    const procesarAsignaturas = (data: Asignatura[]) => {
        const asignaturasReducidas = data.reduce((acc: AsignaturasEstructura, curr) => {
            const nombreNormalizado = curr.nombreDeCurso.toLowerCase();  // Normaliza a minúsculas

            if (!acc[nombreNormalizado]) {
                acc[nombreNormalizado] = {
                    codigo: curr.codigo,
                    secciones: {}
                };
            }

            // Procesar los grupos, manejando el caso null
            const gruposCodigos = curr.grupos
                ? curr.grupos.map((grupo) => grupo.map(estudiante => estudiante.codigo))
                : [];

            acc[nombreNormalizado].secciones[curr.seccion] = {
                tieneGrupos: curr.grupos !== null,
                grupos: gruposCodigos
            };

            return acc;
        }, {});

        return asignaturasReducidas;
    };

    useEffect(() => {
        const fetchAsignaturas = async () => {
            try {
                const asignaturas = await getAsignaturasByProfesor(dataProfesor);
                const asignaturasReducidas = procesarAsignaturas(asignaturas);
                setAsignaturas(asignaturasReducidas);
            } catch (error) {
                console.error('Error fetching asignaturas:', error);
                toast.error("Error al cargar las asignaturas.");
            }
        };

        if (dataProfesor) {
            fetchAsignaturas();
        }
    }, [dataProfesor]);

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        if (token) {
            const codigo_profesor = getUserCodeFromToken(token);
            setFormData(prevState => ({
                ...prevState,
                codigo_profesor: codigo_profesor,
            }));
        }
    }, []); // Solo se ejecuta una vez cuando el componente se monta

    useEffect(() => {
        const fetchCategorias = async () => {
            try {
                const categorias = await getCategorias();
                const mappedOptions = categorias.map((categoria) => ({
                    label: categoria.name,
                    value: categoria,
                }));
                setCategoriasOptions(mappedOptions);
            } catch (error) {
                console.error('Error fetching categorías:', error);
                toast.error("Error al cargar las categorías.");
            }
        };

        fetchCategorias();
    }, []);

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        if (token) {
            const data_profesor = getUserForSubject(token);
            setDataProfesor(data_profesor);
            console.log(data_profesor)
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const token = sessionStorage.getItem('token');
        if (token) {
            const codigo_profesor = getUserCodeFromToken(token);
            setFormData(prevState => ({
                ...prevState,
                codigo_profesor: codigo_profesor,
            }));
        } else {
            toast.error('No se encontró el token de autenticación.');
            return;
        }

        if (isSubmitting) return;

        if (
            !formData.nombre ||
            !formData.objetivo ||
            !formData.impacto_social ||
            !formData.codigo_asignatura ||
            !formData.seccion ||
            !formData.codigos_autores ||
            !formData.codigo_profesor ||
            formData.codigos_autores.length == 0
        ) {
            toast.error('Por favor, complete todos los campos obligatorios.')
            return;
        }

        setIsSubmitting(true);

        const submitPromise = createIdeaRegistrada(formData);
        toast.promise(
            submitPromise,
            {
                loading: 'Registrando idea...',
                success: 'Idea registrada correctamente!',
                error: (err: Error) => err.message || 'Ocurrió un error al registrar la idea.',
            }
        ).then(() => {
            handleClear();
        }).finally(() => {
            setIsSubmitting(false);
        });
    };

    // Función para limpiar el formulario
    const handleClear = () => {
        setFormData(defaultIdeaCreacion);
        setSelectedSubCategorias([]);
        setSelectedCategorias([]);
        setSelectedCurso(null);
        setSelectedSeccion(null);
        setSelectedGrupo(null);

        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    useEffect(() => {
        if (selectedCategorias.length) {
            const todasSubcategorias = selectedCategorias.flatMap(categoriaOption =>
                categoriaOption.value.subcategorias.map(subCategoria => ({
                    label: subCategoria.name,
                    value: subCategoria,
                }))
            );
            setSubCategoriasOptions(todasSubcategorias);
            setSelectedSubCategorias([]);
        } else {
            setSubCategoriasOptions([]);
            setSelectedSubCategorias([]);
        }
    }, [selectedCategorias]);

    // Hook para actualizar las subcategorías seleccionadas en el formData
    useEffect(() => {
        setFormData(prevFormData => ({
            ...prevFormData,
            subcategorias: selectedSubCategorias.map(option => option.value.name)
        }));
    }, [selectedSubCategorias]);

    // Hook para actualizar las categorías seleccionadas en el formData
    useEffect(() => {
        setFormData(prevFormData => ({
            ...prevFormData,
            categorias: selectedCategorias.map(option => option.value.name)
        }));
    }, [selectedCategorias]);

    const handleTextAreaChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        if (value.length > 140) return;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Computar las opciones solo cuando se necesitan (asignaturas)
    const asignaturasOptions = useMemo(() => {
        if (!asignaturas) return [];

        return Object.keys(asignaturas).map(nombre => ({
            label: nombre.toUpperCase(),
            value: nombre
        }));
    }, [asignaturas]);

    const seccionesOptions = useMemo(() => {
        if (!asignaturas || !selectedCurso) return [];

        return Object.keys(asignaturas[selectedCurso.value].secciones || {}).map(seccion => ({
            label: `Sección ${seccion}`,
            value: seccion
        }));
    }, [selectedCurso, asignaturas]);

    // Computar las opciones de grupos
    const gruposOptions = useMemo(() => {
        if (!asignaturas || !selectedCurso || !selectedSeccion) return [];

        const seccionData = asignaturas[selectedCurso.value]
            ?.secciones[parseInt(selectedSeccion.value)];

        if (!seccionData?.tieneGrupos) return [];

        return seccionData.grupos.map((grupo, index) => ({
            label: `Grupo ${index + 1} (${grupo.length} estudiantes)`,
            value: index.toString()
        }));
    }, [selectedCurso, asignaturas, selectedSeccion]);

    const handleSelectCategorias = (selected: { label: string, value: Categoria }[]) => {
        setSelectedCategorias(selected);
    };

    const handleSelectSubCategorias = (selected: { label: string, value: SubCategoria }[]) => {
        setSelectedSubCategorias(selected);
    };

    // Función para manejar la selección de asignatura
    const handleSelectAsignatura = (option: { label: string; value: string }) => {
        const nombreCurso = option.value;
        setSelectedCurso(option);
        setSelectedSeccion(null);
        setSelectedGrupo(null);
        setFormData(prev => ({
            ...prev,
            codigo_asignatura: asignaturas[nombreCurso].codigo.toString(),
            seccion: '',
            codigos_autores: []
        }));
    };

    const handleSelectSeccion = (option: { label: string; value: string }) => {
        setSelectedSeccion(option);
        setSelectedGrupo(null);
        setFormData(prev => ({
            ...prev,
            seccion: option.value,
            codigos_autores: []
        }));
    };

    const handleSelectGrupo = (option: { label: string; value: string }) => {
        if (!selectedCurso || !selectedSeccion) return;
        setSelectedGrupo(option);
        const grupoIndex = parseInt(option.value);

        // Obtener los códigos del grupo seleccionado
        const codigosGrupo = asignaturas[selectedCurso.value]
            ?.secciones[parseInt(selectedSeccion.value)]
            ?.grupos[grupoIndex] || [];

        setFormData(prev => ({
            ...prev,
            codigos_autores: codigosGrupo
        }));
    };

    return {
        formData,
        isSubmitting,
        categoriasOptions,
        subCategoriasOptions,
        asignaturasOptions,
        seccionesOptions,
        gruposOptions,
        selectedCategorias,
        selectedSubCategorias,
        selectedCurso,
        selectedSeccion,
        selectedGrupo,
        handleTextAreaChange,
        handleSelectCategorias,
        handleSelectSubCategorias,
        handleSelectAsignatura,
        handleSelectSeccion,
        handleSelectGrupo,
        handleClear,
        handleSubmit,
    };
}