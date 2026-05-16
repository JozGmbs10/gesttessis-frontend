import { useNavigate } from 'react-router-dom';
import { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import './register.css';
import Input from '../../Atoms/Input';
import PasswordInput from '../../Atoms/PasswordInput';
import ModalRegistered from '../RegisteredModal';
import Swal from 'sweetalert2';
import Header from '../../Atoms/Header';
import Footer from '../../Atoms/Footer';

interface Usuario {
  nombreUsuario: string;
  codigoInstitucional: string;
  nombres: string;
  apellidos: string;
  correoInstitucional: string;
  correoPersonal: string;
  celular: string;
  investigador: boolean;
  encargado: boolean;
  egresado: boolean;
  contraseña: string;
}

const Registro = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [tipoUsuario, setTipoUsuario] = useState<'Profesor' | 'Alumno'>('Profesor');
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const [usuario, setUsuario] = useState<Usuario>({
    nombreUsuario: '',
    codigoInstitucional: '',
    nombres: '',
    apellidos: '',
    correoInstitucional: '',
    correoPersonal: '',

    celular: '',
    investigador: false,
    encargado: false,
    egresado: false,
    contraseña: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    validateForm();
  }, [usuario, tipoUsuario]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    const validators = {
      nombreUsuario: (value: string) => {
        if (!value) return 'El nombre de usuario es requerido';
        if (value.length < 4) return 'El nombre de usuario debe tener al menos 4 caracteres';
        if (value.length > 20) return 'El nombre de usuario no puede exceder 20 caracteres';
        if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Solo se permiten letras, números y guiones bajos';
        return '';
      },
      contraseña: (value: string) => {
        if (!value) return 'La contraseña es requerida';
        if (value.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
        if (value.length > 20) return 'La contraseña no puede exceder 20 caracteres';
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          return 'La contraseña debe contener al menos una mayúscula, una minúscula y un número';
        }
        return '';
      },
      codigoInstitucional: (value: string) => {
        if (!value) return 'El código institucional es requerido';
        if (tipoUsuario === 'Alumno') {
          if (!/^\d{8}$/.test(value)) return 'El código debe tener exactamente 8 dígitos';
        } else {
          if (!/^[a-zA-Z0-9]{6}$/.test(value)) return 'El código debe tener exactamente 6 caracteres';
        }
        return '';
      },
      nombres: (value: string) => {
        if (!value) return 'El nombre es requerido';
        if (!/^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]{2,50}$/.test(value)) return 'El nombre solo debe contener letras';
        return '';
      },
      apellidos: (value: string) => {
        if (!value) return 'Los apellidos son requeridos';
        if (!/^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]{2,50}$/.test(value)) return 'Los apellidos solo deben contener letras';
        return '';
      },
      correoInstitucional: (value: string) => {
        if (!value) return 'El correo institucional es requerido';
        if (!/^[a-zA-Z0-9._%+-]+@unmsm\.edu\.pe$/.test(value)) {
          return 'Debe ser un correo institucional válido (@unmsm.edu.pe)';
        }
        return '';
      },

      correoPersonal: (value: string) => {
        if (!value) return 'El correo personal es requerido';
        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
          return 'Debe ser un correo personal válido';
        }
        return '';
      },

      celular: (value: string) => {
        if (!value) return 'El número de celular es requerido';
        return '';
      },
    };

    Object.keys(validators).forEach((field) => {
      const error = validators[field as keyof typeof validators](usuario[field as keyof Usuario] as string);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setIsFormValid(isValid);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = e.target.checked;
      setUsuario(prev => ({
        ...prev,
        [name]: checked
      }));
      return;
    }

    let validatedValue = value;

    switch (name) {

      case 'codigoInstitucional':
        if (tipoUsuario === 'Alumno') {
          validatedValue = value.replace(/\D/g, '').slice(0, 8);
        } else {
          validatedValue = value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6);
        }
        break;
      case 'celular':
        validatedValue = value.replace(/\D/g, '').slice(0, 9);
        break;
      case 'nombres':
      case 'apellidos':
        validatedValue = value.replace(/[^a-zA-ZñÑáéíóúÁÉÍÓÚ\s]/g, '');
        break;
      case 'contraseña':
        validatedValue = value;
        break;
    }

    setUsuario(prev => ({
      ...prev,
      [name]: validatedValue
    }));

    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateForm();
  };

  const buildRequestBody = (tipoUsuario: string, usuario: Usuario) => {
    if (tipoUsuario === 'Profesor') {
      return {
        rol: tipoUsuario,
        nombre: usuario.nombres,
        apellido: usuario.apellidos,
        codigo: usuario.codigoInstitucional,
        correo: usuario.correoPersonal,
        correoInstitucional: usuario.correoInstitucional,
        telefono: usuario.celular,
        encargadoEscuela: usuario.encargado || false,
        investigador: usuario.investigador || false,
        nombreUsuario: usuario.nombreUsuario,
        contraseña: usuario.contraseña,
      };
    } else if (tipoUsuario === 'Alumno') {
      return {
        rol: tipoUsuario,
        nombre: usuario.nombres,
        apellido: usuario.apellidos,
        codigo: usuario.codigoInstitucional,
        correoPersonal: usuario.correoPersonal,
        correoInstitucional: usuario.correoInstitucional,
        celular: usuario.celular,
        egresado: usuario.egresado || false,
        nombreUsuario: usuario.nombreUsuario,
        contraseña: usuario.contraseña,
      };
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isFormValid) {
      await Swal.fire({
        icon: 'error',
        title: 'Error de validación',
        text: 'Por favor, complete todos los campos correctamente',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    setLoading(true);

    try {
      const body = buildRequestBody(tipoUsuario, usuario);
      console.log(body)
      // const response = await fetch(`${import.meta.env.VITE_API_URL}/u/api/auth/register`, {
      // 	method: 'POST',
      // 	headers: {
      // 		'Content-Type': 'application/json',
      // 	},
      // 	body: JSON.stringify(body),
      // });

      // if (response.ok) {
      // 	setShowModal(true);
      // } else {
      // 	throw new Error('Error en el registro');
      // }
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Ocurrió un error al registrar. Por favor, intente nuevamente.',
        confirmButtonColor: '#3085d6'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    setShowModal(false);
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100 h-screen w-screen">
      <Header />

      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Registro Institucional
        </h1>
        <div className="mb-8 flex justify-center gap-4">
          <button
            type="button"
            onClick={() => setTipoUsuario('Profesor')}
            className={`px-6 py-3 rounded-lg transition-all duration-300 ${tipoUsuario === 'Profesor'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
          >
            Profesor
          </button>
          <button
            type="button"
            onClick={() => setTipoUsuario('Alumno')}
            className={`px-6 py-3 rounded-lg transition-all duration-300 ${tipoUsuario === 'Alumno'
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
          >
            Alumno
          </button>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                id="nombreUsuario"
                name="nombreUsuario"
                type="text"
                value={usuario.nombreUsuario}
                placeholder="Nombre de usuario"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.nombreUsuario && errors.nombreUsuario ? 'campoIncorrecto' : ''}
              />
              {touched.nombreUsuario && errors.nombreUsuario && (
                <p className="text-sm text-red-500 mt-1">{errors.nombreUsuario}</p>
              )}
            </div>

            <div>
              <PasswordInput
                id="contraseña"
                name="contraseña"
                value={usuario.contraseña}
                idCaja="id-caja"
                placeholder="Contraseña"
                onChange={handleInputChange}
                onBlur={handleBlur}
                extraClasses={touched.contraseña && errors.contraseña ? 'campoIncorrecto' : ''}
              />
              {touched.contraseña && errors.contraseña && (
                <p className="text-sm text-red-500 mt-1">{errors.contraseña}</p>
              )}
            </div>

            <div>
              <Input
                id="nombres"
                name="nombres"
                type="text"
                value={usuario.nombres}
                placeholder="Nombres"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.nombres && errors.nombres ? 'campoIncorrecto' : ''}
              />
              {touched.nombres && errors.nombres && (
                <p className="text-sm text-red-500 mt-1">{errors.nombres}</p>
              )}
            </div>

            <div>
              <Input
                id="apellidos"
                name="apellidos"
                type="text"
                value={usuario.apellidos}
                placeholder="Apellidos"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.apellidos && errors.apellidos ? 'campoIncorrecto' : ''}
              />
              {touched.apellidos && errors.apellidos && (
                <p className="text-sm text-red-500 mt-1">{errors.apellidos}</p>
              )}
            </div>

            <div>
              <Input
                id="correoInstitucional"
                name="correoInstitucional"
                type="email"
                value={usuario.correoInstitucional}
                placeholder="Correo institucional"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.correoInstitucional && errors.correoInstitucional ? 'campoIncorrecto' : ''}
              />
              {touched.correoInstitucional && errors.correoInstitucional && (
                <p className="text-sm text-red-500 mt-1">{errors.correoInstitucional}</p>
              )}
            </div>

            <div>
              <Input
                id="correoPersonal"
                name="correoPersonal"
                type="email"
                value={usuario.correoPersonal}
                placeholder="Correo personal"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.correoPersonal && errors.correoPersonal ? 'campoIncorrecto' : ''}
              />
              {touched.correoPersonal && errors.correoPersonal && (
                <p className="text-sm text-red-500 mt-1">{errors.correoPersonal}</p>
              )}
            </div>


            <div>
              <Input
                id="celular"
                name="celular"
                type="text"
                value={usuario.celular}
                placeholder="Celular (empezar con 9)"
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.celular && errors.celular ? 'campoIncorrecto' : ''}
                maxLength={9}
              />
              {touched.celular && errors.celular && (
                <p className="text-sm text-red-500 mt-1">{errors.celular}</p>
              )}
            </div>

            <div>
              <Input
                id="codigoInstitucional"
                name="codigoInstitucional"
                type="text"
                value={usuario.codigoInstitucional}
                placeholder={`Código ${tipoUsuario === 'Alumno' ? '(8 dígitos)' : '(6 caracteres)'}`}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={touched.codigoInstitucional && errors.codigoInstitucional ? 'campoIncorrecto' : ''}
                maxLength={tipoUsuario === 'Alumno' ? 8 : 6}
              />
              {touched.codigoInstitucional && errors.codigoInstitucional && (
                <p className="text-sm text-red-500 mt-1">{errors.codigoInstitucional}</p>
              )}
            </div>

            {tipoUsuario === 'Alumno' ? (
              <div className="md:col-span-2 flex items-center gap-2 bg-gray-50 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="egresado"
                    checked={usuario.egresado}
                    onChange={handleInputChange}
                    className="form-checkbox h-5 w-5 text-blue-600 transition duration-150 ease-in-out"
                  />
                  <span className="text-gray-700">¿Eres egresado?</span>
                </label>
              </div>
            ) : (
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="investigador"
                    checked={usuario.investigador}
                    onChange={handleInputChange}
                    className="form-checkbox h-5 w-5 text-blue-600 transition duration-150 ease-in-out"
                  />
                  <span className="text-gray-700">Investigador</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="encargado"
                    checked={usuario.encargado}
                    onChange={handleInputChange}
                    className="form-checkbox h-5 w-5 text-blue-600 transition duration-150 ease-in-out"
                  />
                  <span className="text-gray-700">Encargado</span>
                </label>
              </div>
            )}
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={loading || !isFormValid}
              className={`w-full py-3 rounded-lg text-white font-medium transition-all duration-300 ${loading || !isFormValid
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Procesando...</span>
                </div>
              ) : (
                'Crear cuenta'
              )}
            </button>
          </div>

          <div className="mt-6 text-center text-sm text-gray-600">
            ¿Ya tienes una cuenta?{' '}

            <span
              onClick={() => navigate('/login')}
              className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
            >
              Iniciar sesión
            </span>
          </div>
        </form>
      </div>

      {showModal && <ModalRegistered onContinue={handleContinue} />}
      <Footer />
    </div>

  );
};

export default Registro;
