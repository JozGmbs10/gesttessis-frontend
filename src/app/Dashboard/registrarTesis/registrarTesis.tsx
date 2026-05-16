import { useEffect, useState } from "react";
import Input from "../../../components/Atoms/Input";
import OptionsList from "../../../components/Atoms/optionsList/OptionsList";
import TextArea from "../../../components/Atoms/TextArea";
import { MultiSelect } from "react-multi-select-component";
import DatePicker from 'react-date-picker';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import useSelect from "../../../hooks/useSelect";
import { getUserForSubject } from "../../../utils/decodeToken";
import useSingleSelect from "../../../hooks/useSingleSelect";
import Swal from "sweetalert2";
import { customStrings } from "../../../utils/multiSelectStyles";
import { Asignatura, Categoria, Curso, Ideas, SubCategoria, Value, FormData } from "../../../interfaces/tesisR";
import toast from "react-hot-toast";


const RegistrarTesis = () => {
  const initialFormData: FormData = {
    titulo: '',
    objetivo: '',
    aporteSocial: '',
    estado: '',
    gradoAvance: 0,
    categoria: '',
    subCategoria: [],
    estaImplementada: 0,

    codigoIdea: [],
    problema: '',
    tecnologias: '',
    profesores: '',
    codigoAsignaturas: [],
    codigoAutores: [],
    calificacion: 0,
    fechaSustentacion: '',
    fechaPublicacion: '',
    fechaInicioProcesoSelectivo: ''
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [implementadaChecked, setImplementadaChecked] = useState(false);
  const [dataProfesor, setDataProfesor] = useState<any>(null);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<Categoria | null>(null);
  const [categoriaOptions, setCategoriaOptions] = useState<{ label: string; value: Categoria }[]>([]);
  const [, setSubCategorias] = useState<{ label: string; value: SubCategoria }[]>([]);
  const [subCategoriasOptions, setSubCategoriasOptions] = useState<{ label: string; value: SubCategoria }[]>([]);
  const [selectedSubCategorias, setSelectedSubCategorias] = useState<{ label: string; value: SubCategoria }[]>([]);
  const [tiempoTranscurrido, setTiempoTranscurrido] = useState<string>('');

  const estadoOptions = [
    { label: 'En progreso', value: 'En progreso' },
    { label: 'Activo', value: 'Activo' }
  ];

  const {
    options: asignaturas,
    setOptions: setAsignaturas,
    selected: selectedAsignatura,
    handleSelectChange: handleSelectAsignatura
  } = useSingleSelect<Asignatura>([]);

  const {
    options: autores,
    setOptions: setAutores,
    selected: selectedAutores,
    handleSelectChange: handleSelectAutores
  } = useSelect<string>([], 2);

  const {
    options: ideas,
    setOptions: setIdeas,
    selected: selectedIdea,
    handleSelectChange: handleSelectIdea
  } = useSingleSelect<string>([]);

  const getToken = () => sessionStorage.getItem('token');

  // Calcular tiempo transcurrido desde la publicación
  useEffect(() => {
    if (formData.fechaPublicacion) {
      const fechaPublicacion = new Date(formData.fechaPublicacion);
      const fechaActual = new Date();
      
      let years = fechaActual.getFullYear() - fechaPublicacion.getFullYear();
      let months = fechaActual.getMonth() - fechaPublicacion.getMonth();
      
      if (months < 0) {
        years--;
        months += 12;
      }
      
      let resultado = '';
      if (years > 0) {
        resultado += `${years} año${years !== 1 ? 's' : ''}`;
      }
      if (months > 0) {
        if (resultado !== '') resultado += ', ';
        resultado += `${months} mes${months !== 1 ? 'es' : ''}`;
      }
      
      if (resultado === '') {
        const diffDays = Math.floor((fechaActual.getTime() - fechaPublicacion.getTime()) / (1000 * 60 * 60 * 24));
        resultado = `${diffDays} día${diffDays !== 1 ? 's' : ''}`;
      }
      
      setTiempoTranscurrido(resultado);
    } else {
      setTiempoTranscurrido('');
    }
  }, [formData.fechaPublicacion]);

  // Obtiene data del profesor
  useEffect(() => {
    const token = getToken();
    if (token) {
      const data_profesor = getUserForSubject(token);
      setDataProfesor(data_profesor);
      console.log(data_profesor);
    }
  }, []);

  // Procesa las asignaturas filtrando solo las de tesis
  const procesarAsignaturas = (data: Asignatura[]) => {
    const cursosFiltrados: Curso[] = [
      { codigo: '20118081', nombre: 'metodologia de la elaboración de tesis' },
      { codigo: '20118091', nombre: 'desarrollo de proyectos de tesis i' },
      { codigo: '20118101', nombre: 'desarrollo de proyectos de tesis ii' }
    ];

    const cursosFiltradosLowerCase = cursosFiltrados.map(curso => ({
      codigo: curso.codigo,
      nombre: curso.nombre.toLowerCase()
    }));

    return data.filter(asignatura => {
      const nombreLower = asignatura.nombreDeCurso.toLowerCase();
      return cursosFiltradosLowerCase.some(curso =>
        nombreLower.includes(curso.nombre) || asignatura.codigo === curso.codigo
      );
    });
  };

  // Obtiene las asignaturas (general o según profesor)
  const fetchAsignaturasData = async () => {
    const token = getToken();
    if (!token) return;
    try {
      let response;
      if (dataProfesor) {
        response = await fetch(`${import.meta.env.VITE_API_URL}/a/api/asignatura-profesor`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(dataProfesor)
        });
      } else {
        response = await fetch(`${import.meta.env.VITE_API_URL}/a/api/asignaturas`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        });
      }
      if (!response.ok) throw new Error('Error fetching asignaturas');
      const data: Asignatura[] = await response.json();
      const mappedOptions = dataProfesor
        ? procesarAsignaturas(data).map(asignatura => ({
          label: `${asignatura.nombreDeCurso ? asignatura.nombreDeCurso.toUpperCase() : 'Curso no disponible'} - ${asignatura.seccion ? `Secc. ${asignatura.seccion}` : 'Sección no disponible'
            }`,
          value: asignatura
        }))
        : data.map(asignatura => ({
          label: asignatura.nombreDeCurso.toUpperCase(),
          value: asignatura
        }));
      setAsignaturas(mappedOptions);
    } catch (error) {
      console.error('Error fetching asignaturas:', error);
      toast.error("Error al cargar las asignaturas");
    }
  };

  useEffect(() => {
    fetchAsignaturasData();
  }, [dataProfesor]);

  // Obtiene ideas según los autores seleccionados
  const fetchIdeasXAlumno = async () => {
    const token = getToken();
    if (!token) return;
    try {
      const requests = selectedAutores.map(async (opcion: { label: string; value: string }) => {
        const codigo = opcion.value;
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/i/api/idea/separada/by-codigo-alumno/${codigo}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        );
        if (!response.ok) throw new Error(`Error fetching data for codigo ${codigo}`);
        const result = await response.json();
        if (result.success && result.data && result.data.length > 0) {
          const ideasConCodigo = await Promise.all(
            result.data.map(async (idea: any) => {
              const detalleResponse = await fetch(
                `${import.meta.env.VITE_API_URL}/i/api/idea/separada/${idea._id}`,
                {
                  method: 'GET',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                  }
                }
              );
              if (!detalleResponse.ok) throw new Error(`Error fetching idea details for _id ${idea._id}`);
              const detalleResult = await detalleResponse.json();
              if (detalleResult.success && detalleResult.data) {
                return { label: detalleResult.data.codigo, value: idea._id };
              } else {
                console.log(`No details for idea _id ${idea._id}`);
                return null;
              }
            })
          );
          return ideasConCodigo.filter((idea: any) => idea !== null);
        }
        return [];
      });
      const results = await Promise.all(requests);
      const ideasUnificadas = results.flat().filter((idea: any) => idea !== undefined);
      const uniqueIdeas = Array.from(new Map(ideasUnificadas.map(idea => [idea.value, idea])).values());
      setIdeas(uniqueIdeas);
    } catch (error) {
      console.error('Error al obtener las ideas:', error);
    }
  };

  // Obtiene ideas usadas cuando no hay autores seleccionados
  const fetchIdeasUsed = async () => {
    const token = getToken();
    if (!token) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/i/api/idea/usada`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });
      if (!response.ok) throw new Error('Error fetching ideas');
      const ideasData: Ideas[] = await response.json();
      const mappedOptions = ideasData.map(idea => ({
        label: idea.codigo,
        value: idea.codigo
      }));
      setIdeas(mappedOptions);
    } catch (error) {
      console.error('Error fetching ideas:', error);
    }
  };

  useEffect(() => {
    if (selectedAutores && selectedAutores.length > 0) {
      fetchIdeasXAlumno();
    } else {
      fetchIdeasUsed();
      handleSelectIdea(null);
    }
  }, [selectedAutores]);

  // Obtiene las categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      const token = getToken();
      if (!token) return;
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/c/api/api/v1/categorias`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Error fetching categorias');
        const result = await response.json();
        const mappedOptions = result.data.map((categoria: Categoria) => ({
          label: categoria.name,
          value: categoria
        }));
        setCategoriaOptions(mappedOptions);
      } catch (error) {
        console.error('Error fetching categorias:', error);
      }
    };
    fetchCategorias();
  }, []);

  // Actualiza las subcategorías según la categoría seleccionada
  useEffect(() => {
    if (categoriaSeleccionada) {
      const opts = categoriaSeleccionada.subcategorias.map(sub => ({
        label: sub.name,
        value: sub
      }));
      setSubCategoriasOptions(opts);
    } else {
      setSubCategoriasOptions([]);
    }
    setSelectedSubCategorias([]);
  }, [categoriaSeleccionada]);


  const validateField = (value: any, fieldName: string) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      Swal.fire({
        icon: 'warning',
        title: 'Campo requerido',
        text: `El campo ${fieldName} es obligatorio`,
        confirmButtonColor: '#f97316'
      });
      return false;
    }
    if (typeof value === 'number' && value < 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Valor inválido',
        text: `El campo ${fieldName} no puede ser negativo`,
        confirmButtonColor: '#f97316'
      });
      return false;
    }
    if (Array.isArray(value) && value.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campo requerido',
        text: `Debe seleccionar al menos un valor en ${fieldName}`,
        confirmButtonColor: '#f97316'
      });
      return false;
    }
    return true;
  };

  const prepareDataToSend = () => {
    const codigoAsignaturas = selectedAsignatura
      ? [
        {
          codigo: selectedAsignatura.value.codigo,
          seccion: selectedAsignatura.value.seccion
        }
      ]
      : [];
    const codigoIdea = selectedIdea ? [selectedIdea.value] : [];
    const subCategoria = selectedSubCategorias.map(sub => sub.value.name);
    const profesoresArray = Array.isArray(dataProfesor.codigo) ? dataProfesor.codigo : [dataProfesor.codigo];
    const codigoAutores = selectedAutores.map(autor => autor.value);
    const tecnologiasArray = formData.tecnologias.split('\n').filter(line => line.trim() !== '');
    return {
      ...formData,
      estado: 'ACTIVO',
      codigoAsignaturas,
      codigoIdea,
      subCategoria,
      profesores: profesoresArray,
      codigoAutores,
      tecnologias: tecnologiasArray
    };
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const token = getToken();
    if (!token) {
      Swal.fire({
        icon: 'error',
        title: 'Error de autenticación',
        text: 'No se encontró el token de autenticación',
        confirmButtonColor: '#f97316'
      });
      return;
    }
    if (!validateField(formData.titulo, 'Título')) return;
    if (!validateField(formData.objetivo, 'Objetivo')) return;
    if (!validateField(formData.estado, 'Estado')) return;
    if (!validateField(formData.categoria, 'Categoría')) return;
    if (!validateField(formData.tecnologias, 'Tecnologías')) return;
    if (!validateField(formData.problema, 'Problema')) return;
    if (!validateField(formData.fechaSustentacion, 'Fecha de sustentación')) return;
    if (!validateField(formData.fechaPublicacion, 'Fecha de publicación')) return;
    //if (!validateField(formData.fechaInicioProcesoSelectivo, 'Fecha de vigencia')) return;
    if (!validateField(formData.calificacion.toString(), 'Calificación')) return;
    if (!validateField(formData.aporteSocial, 'Aporte social')) return;
    if (!validateField(formData.gradoAvance.toString(), 'Grado de avance')) return;
    if (!validateField(formData.estaImplementada.toString(), 'Está implementada')) return;

    if (!selectedAsignatura) {
      Swal.fire({
        icon: 'warning',
        title: 'Campo requerido',
        text: 'Debe seleccionar una asignatura',
        confirmButtonColor: '#f97316'
      });
      return;
    }
    if (selectedAutores.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campo requerido',
        text: 'Debe seleccionar al menos un autor',
        confirmButtonColor: '#f97316'
      });
      return;
    }
    try {
      const dataToSend = prepareDataToSend();
      console.log('Datos a enviar:', dataToSend);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/tn/api/tesis`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(dataToSend)
      });
      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: 'Tesis registrada exitosamente',
          confirmButtonColor: '#f97316'
        });
        handleLimpiar();
      } else {
        console.error('Error al enviar datos al backend.');
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al registrar la tesis',
          confirmButtonColor: '#f97316'
        });
      }
    } catch (error) {
      console.error('Error al registrar:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al registrar la tesis',
        confirmButtonColor: '#f97316'
      });
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = event.target;
    if (type === 'checkbox') {
      setImplementadaChecked(checked);
      setFormData(prev => ({ ...prev, estaImplementada: checked ? 1 : 0 }));
    } else {
      setFormData(prev => ({ ...prev, [id]: value }));
    }
  };

  const handleTecnologiasChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, tecnologias: event.target.value }));
  };

  const handleOptionSelect = (name: keyof FormData) => (option: { label: string; value: string | Categoria }) => {
    setFormData(prev => ({
      ...prev,
      [name]: typeof option.value === 'string' ? option.value : option.value.name
    }));
    if (name === 'categoria') {
      setCategoriaSeleccionada(option.value as Categoria);
    }
  };

  const handleOptionSelectAsignatura = () => (option: { label: string; value: Asignatura }) => {
    const codigosDeAlumnos = option.value.alumnos.map(alumno => alumno.codigo);
    const opcionesDeCodigos = codigosDeAlumnos
      .sort((a, b) => Number(a) - Number(b))
      .map(codigo => ({ label: codigo, value: codigo }));
    setAutores(opcionesDeCodigos);
  };

  const handleLimpiar = () => {
    setFormData(initialFormData);
    setImplementadaChecked(false);
    handleSelectAsignatura(null);
    handleSelectAutores([]);
    setSubCategorias([]);
    handleSelectIdea(null);
    setTiempoTranscurrido('');
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDateChange = (date: Value | null, field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: date instanceof Date ? date.toISOString().split('T')[0] : ''
    }));
  };

  return (
    <div className="flex flex-col justify-start items-center w-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
      <h2 className="text-2xl md:text-3xl font-bold text-black items-start text-center">Registrar Tesis</h2>
      <div className="flex flex-col w-full">
        <p className="self-end text-gray-500 mt-2">
          <span className="text-red-500">*</span>Campo obligatorio
        </p>
      </div>
      <form onSubmit={handleSubmit} className="w-full space-y-8" autoComplete="off">
        <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md">
          <h3 className="flex items-center gap-2 col-span-full text-xl font-bold text-black">
            <span className="mr-3">📝</span>Información Principal
          </h3>
          <div className="grid grid-cols-1 gap-y-8 w-full mx-auto md:grid md:grid-cols-2 md:gap-x-10 lg:grid lg:grid-cols-3 lg:gap-x-10">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Título <span className="text-red-500">*</span>
              </label>
              <Input id="titulo" name="titulo" type="text" placeholder="Título de la tesis" value={formData.titulo} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Objetivo <span className="text-red-500">*</span>
              </label>
              <Input id="objetivo" name="objetivo" type="text" placeholder="Objetivo de la tesis" value={formData.objetivo} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Asignatura <span className="text-red-500">*</span>
              </label>
              <OptionsList
                id="codigoAsignaturas"
                name="codigoAsignaturas"
                placeholder="Seleccione asignatura"
                options={asignaturas}
                value={selectedAsignatura}
                onChange={(option) => {
                  handleSelectAsignatura(option);
                  handleOptionSelectAsignatura()(option);
                }}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Autores <span className="text-red-500">*</span>
              </label>
              <MultiSelect
                options={autores}
                value={selectedAutores}
                onChange={handleSelectAutores}
                labelledBy="Seleccionar autores"
                hasSelectAll={false}
                overrideStrings={customStrings}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Ideas <span className="text-red-500">*</span>
              </label>
              <OptionsList
                id="codigoIdea"
                name="codigoIdea"
                options={ideas}
                placeholder="Seleccione idea"
                value={selectedIdea}
                onChange={handleSelectIdea}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Categoría</label>
              <OptionsList
                id="categoria"
                name="categoria"
                placeholder="Seleccione categoría"
                options={categoriaOptions}
                value={categoriaOptions.find(opt => opt.value.name === formData.categoria) || null}
                onChange={handleOptionSelect('categoria')}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Subcategorías</label>
              <MultiSelect
                options={subCategoriasOptions}
                value={selectedSubCategorias}
                onChange={setSelectedSubCategorias}
                labelledBy="Seleccionar subcategorías"
                hasSelectAll={false}
                overrideStrings={customStrings}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tecnologías</label>
              <TextArea
                id="tecnologias"
                name="tecnologias"
                rows={3}
                placeholder="Ingrese las tecnologías (una por línea)"
                value={formData.tecnologias}
                onChange={handleTecnologiasChange}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Problema <span className="text-red-500">*</span>
              </label>
              <Input id="problema" name="problema" type="text" placeholder="Problema de la tesis" value={formData.problema} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Aporte Social <span className="text-red-500">*</span>
              </label>
              <Input id="aporteSocial" name="aporteSocial" type="text" placeholder="Aporte Social de la tesis" value={formData.aporteSocial} onChange={handleChange} />
            </div>
          </div>
        </div>
        <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md">
          <h3 className="flex items-center gap-2 col-span-full text-xl font-bold text-black">
            <span className="mr-3">📅</span>Fechas y Estado
          </h3>
          <div className="grid grid-cols-1 gap-y-8 w-full mx-auto md:grid md:grid-cols-2 md:gap-x-10 lg:grid lg:grid-cols-3 lg:gap-x-10">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Fecha de sustentación</label>
              <div className="styleDatePicker">
                <DatePicker
                  onChange={(date) => handleDateChange(date as Value, 'fechaSustentacion')}
                  value={formData.fechaSustentacion ? new Date(`${formData.fechaSustentacion}T00:00:00`) : null}
                  className="w-full !bg-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Fecha de publicación</label>
              <div className="styleDatePicker">
                <DatePicker
                  onChange={(date) => handleDateChange(date as Value, 'fechaPublicacion')}
                  value={formData.fechaPublicacion ? new Date(`${formData.fechaPublicacion}T00:00:00`) : null}
                  className="w-full bg-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Fecha de Vigencia</label>
              {/* 
              <div className="styleDatePicker">
                <DatePicker
                  onChange={(date) => handleDateChange(date as Value, 'fechaInicioProcesoSelectivo')}
                  value={formData.fechaInicioProcesoSelectivo ? new Date(`${formData.fechaInicioProcesoSelectivo}T00:00:00`) : null}
                  className="w-full bg-white"
                />
              </div> 
              */}
              {tiempoTranscurrido && (
                <p className="text-sm text-gray-600 mt-1">
                  Tiempo transcurrido: {tiempoTranscurrido}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Estado <span className="text-red-500">*</span>
              </label>
              <OptionsList
                id="estado"
                name="estado"
                options={estadoOptions}
                placeholder="Seleccione estado"
                value={estadoOptions.find(opt => opt.value === formData.estado) || null}
                onChange={handleOptionSelect('estado')}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Grado de avance</label>
              <Input id="gradoAvance" name="gradoAvance" type="number" min={0} max={100} placeholder="Grado de avance (%)" value={formData.gradoAvance.toString()} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Calificación</label>
              <Input id="calificacion" name="calificacion" type="number" min={0} max={100} placeholder="Calificación" value={formData.calificacion.toString()} onChange={handleChange} />
            </div>
          </div>
        </div>
        <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md">
          <h3 className="flex items-center gap-2 col-span-full text-xl font-bold text-black">
            <span className="mr-3">📝</span>Información Adicional
          </h3>
          <div className="grid grid-cols-1 gap-y-8 w-full mx-auto md:grid md:grid-cols-2 md:gap-x-10 lg:grid lg:grid-cols-3 lg:gap-x-10">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Implementado</label>
              <input
                type="checkbox"
                checked={implementadaChecked}
                onChange={handleChange}
                className="checkbox [--chkbg:var(--primary-color)]"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-4">
          <button type="button" onClick={handleLimpiar} className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Limpiar
          </button>
          <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
            Registrar
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrarTesis;