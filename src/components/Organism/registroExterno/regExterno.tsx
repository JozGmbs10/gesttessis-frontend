import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordInput from '../../Atoms/PasswordInput';
import OptionsList from '../../Atoms/optionsList/OptionsList';
import Input from '../../Atoms/Input';
import ModalRegistered from '../RegisteredModal';
import '../../../App.css';
import Swal from 'sweetalert2';

interface FormData {
  nombreUsuario: string;
  contraseña: string;
  nombre: string;
  necesidad: string;
  contacto: string;
  codigo: string;
  rol: string;
  organizacion: string;
  correo: string;
}

const organizacionesOptions = [
  { label: 'SAC', value: 'SAC' },
  { label: 'SA', value: 'SA' },
  { label: 'SRL', value: 'SRL' },
  { label: 'EIRL', value: 'EIRL' },
  { label: 'SAA', value: 'SAA' }
];

const RegistroExterno = () => {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    rol: 'AgenteExterno',
    nombreUsuario: '',
    contraseña: '',
    nombre: '',
    necesidad: '',
    contacto: '',
    codigo: '',
    organizacion: '',
    correo: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const navigate = useNavigate();

  const validateField = (name: string) => {
    let errorMessage = '';

    switch (name) {
      case 'nombreUsuario':
        if (!formData.nombreUsuario) {
          errorMessage = 'El usuario es requerido';
        } else if (formData.nombreUsuario.length < 5) {
          errorMessage = 'El usuario debe tener al menos 5 caracteres';
        }
        break;

      case 'contraseña':
        if (!formData.contraseña) {
          errorMessage = 'La contraseña es requerida';
        } else if (formData.contraseña.length < 8) {
          errorMessage = 'La contraseña debe tener al menos 8 caracteres';
        }
        break;

      case 'nombre':
        if (formData.nombre.length < 5) {
          errorMessage = 'El nombre debe tener al menos 5 caracteres';
        }
        break;

      case 'contacto':
        if (formData.contacto.length < 9) {
          errorMessage = 'El contacto debe tener al menos 9 caracteres';
        }
        break;

      case 'codigo':
        if (formData.codigo.length < 8) {
          errorMessage = 'El código debe tener 8 caracteres';
        }
        break;

      case 'correo':
        if (!formData.correo) {
          errorMessage = 'El correo es requerido';
        } else if (!formData.correo.includes('@')) {
          errorMessage = 'Ingrese un correo válido con "@"';
        }
        break;

      case 'organizacion':
        if (!formData.organizacion) {
          errorMessage = 'La organización es requerida';
        }
        break;
    }

    setErrors(prev => ({
      ...prev,
      [name]: errorMessage
    }));

    return !errorMessage;
  };

  const validateForm = () => {
    let isValid = true;
    ['nombreUsuario', 'contraseña', 'nombre', 'contacto', 'codigo', 'correo', 'organizacion'].forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  };


  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) {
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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/u/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          rol: 'AgenteExterno',
          nombre: formData.nombre,
          codigo: formData.codigo,
          necesidad: 'Necesidad de ejemplo',
          organizacion: formData.organizacion,
          contacto: formData.contacto,
          nombreUsuario: formData.nombreUsuario,
          contraseña: formData.contraseña,
          correo: formData.correo,
        })
      });

      if (!response.ok) {
        throw new Error('Error en el registro');
      }

      setShowModal(true);
    } catch (error) {
      await Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Ocurrió un error al crear tu cuenta. Por favor, intenta nuevamente',
        confirmButtonColor: '#3085d6'
      });
    }
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'contacto') {
      newValue = value.replace(/\D/g, '').slice(0, 9);
    } else if (name === 'codigo') {
      newValue = value.replace(/\D/g, '').slice(0, 8);
    }

    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    validateField(e.target.name);
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    if (errors[target.name]) {
      setErrors(prev => ({
        ...prev,
        [target.name]: ''
      }));
    }
  };

  const handleOrganizacionSelect = (option: { label: string; value: string }) => {
    setFormData(prev => ({
      ...prev,
      organizacion: option.value
    }));

    if (errors.organizacion) {
      setErrors(prev => ({
        ...prev,
        organizacion: ''
      }));
    }
  };

  const handleContinue = () => {
    setShowModal(false);
    navigate('/login');
  };

  return (
    <div className="flex-1 flex flex-col w-full">
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-black md:mb-6 md:mt-4 mb-5">
          REGISTRO EXTERNO
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-lg p-6 shadow-md">
          <div>
            <Input
              id="nombreUsuario"
              name="nombreUsuario"
              type="text"
              value={formData.nombreUsuario}
              placeholder="Usuario"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.usuario ? 'border-red-500' : ''}
            />
            {errors.usuario && (
              <p className="text-sm text-red-500 mt-1">{errors.usuario}</p>
            )}
          </div>

          <div>
            <PasswordInput
              id="contraseña"
              name="contraseña"
              value={formData.contraseña}
              placeholder="Contraseña"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              extraClasses={errors.contraseña ? 'border-red-500' : ''}
            />
            {errors.contraseña && (
              <p className="text-sm text-red-500 mt-1">{errors.contraseña}</p>
            )}
          </div>

          <div>
            <Input
              id="nombre"
              name="nombre"
              type="text"
              value={formData.nombre}
              placeholder="Nombres"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.nombre ? 'border-red-500' : ''}
            />
            {errors.nombre && (
              <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>
            )}
          </div>

          <div>
            <Input
              id="necesidad"
              name="necesidad"
              type="text"
              value={formData.necesidad}
              placeholder="Necesidad"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.necesidad ? 'border-red-500' : ''}
            />
            {errors.necesidad && (
              <p className="text-sm text-red-500 mt-1">{errors.necesidad}</p>
            )}

          </div>

          <div>
            <Input
              id="codigo"
              name="codigo"
              type="text"
              value={formData.codigo}
              maxLength={8}
              placeholder="Código institucional"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.codigo ? 'border-red-500' : ''}
            />
            {errors.codigo && (
              <p className="text-sm text-red-500 mt-1">{errors.codigo}</p>
            )}
          </div>

          <div>
            <Input
              id="contacto"
              name="contacto"
              type="text"
              value={formData.contacto}
              placeholder="Contacto"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.celular ? 'border-red-500' : ''}
            />
            {errors.celular && (
              <p className="text-sm text-red-500 mt-1">{errors.celular}</p>
            )}
          </div>

          <div>
            <Input
              id="correo"
              name="correo"
              type="correo"
              value={formData.correo}
              placeholder="Correo electrónico"
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={handleKeyUp}
              className={errors.correo ? 'border-red-500' : ''}
            />
            {errors.correo && (
              <p className="text-sm text-red-500 mt-1">{errors.correo}</p>
            )}
          </div>

          <div>
            <OptionsList
              id="organizacion"
              name="organizacion"
              options={organizacionesOptions}
              placeholder="Seleccione organización"
              onChange={handleOrganizacionSelect}
              value={organizacionesOptions.find(option => option.value === formData.organizacion) || null}
              error={!!errors.organizacion}
            />
            {errors.organizacion && (
              <p className="text-sm text-red-500 mt-1">{errors.organizacion}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Procesando...' : 'Crear Cuenta'}
            </button>
          </div>
        </div>
      </form>

      {showModal && <ModalRegistered onContinue={handleContinue} />}
    </div>
  );
};

export default RegistroExterno;
