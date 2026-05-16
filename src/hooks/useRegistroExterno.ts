import { FormEvent, useRef, useState } from "react";
import { AgenteExterno } from "../interfaces/User";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const ORGANIZATIONS_OPTIONS = [
  { label: 'SAC', value: 'SAC' },
  { label: 'SA', value: 'SA' },
  { label: 'SRL', value: 'SRL' },
  { label: 'EIRL', value: 'EIRL' },
  { label: 'SAA', value: 'SAA' }
];

export const useRegistroExterno = () => {
  const registeredModalRef = useRef<HTMLDialogElement>(null);
  const [loading, setLoading] = useState(false);
  const [selectedOrganizacion, setSelectedOrganizacion] = useState<{ label: string, value: string } | null>(null);
  const [formData, setFormData] = useState<AgenteExterno>({
    rol: 'Externo',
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
    console.log(formData);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/u/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          rol: 'Externo',
          nombre: formData.nombre,
          codigo: formData.codigo,
          necesidad: formData.necesidad,
          organizacion: formData.organizacion,
          contacto: formData.contacto,
          nombreUsuario: formData.nombreUsuario,
          contraseña: formData.contraseña,
          correo: formData.correo
        })
      });

      if (!response.ok) {
        throw new Error('Error en el registro');
      }
      registeredModalRef.current?.showModal();
      // setShowModal(true);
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

  const handleSelectOrganizacion = (option: { label: string; value: string }) => {
    setSelectedOrganizacion(option)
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
    registeredModalRef.current?.close();
    navigate('/login');
  };

  return {
    formData,
    ORGANIZATIONS_OPTIONS,
    selectedOrganizacion,
    errors,
    loading,
    registeredModalRef,
    handleSelectOrganizacion,
    handleChange,
    handleKeyUp,
    handleBlur,
    handleSubmit,
    handleContinue,
  };
}
