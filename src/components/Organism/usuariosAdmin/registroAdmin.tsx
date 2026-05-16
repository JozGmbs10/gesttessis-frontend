import React, { useEffect } from 'react';
import Input from '../../Atoms/Input';
import OptionsList from '../../Atoms/optionsList/OptionsList';


interface ModalRegistroAdminProps {
  selectedRow: Record<string, any> | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const ModalRegistroAdmin: React.FC<ModalRegistroAdminProps> = ({ selectedRow, onCancel, onSuccess }) => {
  const [formData, setFormData] = React.useState({
    id: '',
    nombreUsuario: '',
    contraseña: '',
    estado: '',
    rol: 'Administrador',
    nombre: '',
    apellido: '',
    codigo: '',
    correo: '',
    contacto: '',
    encargadoEscuela: false,
    investigador: false,
    organizacion: '',
    imageUrl: '',
  });

  const [showSuccessModal, setShowSuccessModal] = React.useState(false);

  useEffect(() => {
    if (selectedRow) {
      setFormData({
        ...formData,
        ...selectedRow,
        estado: selectedRow.estado || 'activo',
        imageUrl: selectedRow.imageUrl || '',
      });
    }
  }, [selectedRow]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = event.target as HTMLInputElement;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    const isAdmin = formData.rol === 'Administrador';
    const baseUrl = import.meta.env.VITE_API_URL;

    const url = selectedRow
      ? `${baseUrl}/u/api/admin/${formData.id}`
      : isAdmin
        ? `${baseUrl}/u/api/admin`
        : `${baseUrl}/u/api/auth/register`;

    const method = selectedRow ? 'PUT' : 'POST';

    const filteredFormData = isAdmin
      ? formData
      : {
        nombreUsuario: formData.nombreUsuario,
        contraseña: formData.contraseña,
        estado: formData.estado,
        rol: formData.rol,
        nombre: formData.nombre,
        apellido: formData.apellido,
        codigo: formData.codigo,
        correo: formData.correo,
        contacto: formData.contacto,
        organizacion: formData.organizacion,
      };

    const body = JSON.stringify(filteredFormData);

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionStorage.getItem('token')}`,
        },
        body,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setShowSuccessModal(true);
      onSuccess();
      onCancel();
    } catch (error) {
      console.error('Error al actualizar o crear usuario:', error);
    }
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };

  const estadosOptions = [
    { label: 'Activo', value: 'activo' },
    { label: 'Inactivo', value: 'inactivo' },
  ];

  const rolesOptions = [
    { label: 'Administrador', value: 'Administrador' },
    { label: 'Intermediario', value: 'Intermediario' },
    { label: 'Alumno', value: 'Alumno' },
    { label: 'Externo', value: 'Externo' },
    { label: 'Profesor', value: 'Profesor' },
  ];

  const isAdmin = formData.rol === 'Administrador';
  const isTwoColumn = !isAdmin;

  const modalTitle = selectedRow
    ? `Editar Usuario: ${formData.rol}`
    : `Registro de ${formData.rol || 'Usuario'}`;

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex flex-col items-center justify-center z-50">
      <div className={`bg-zinc-300 px-10 py-10 ${isAdmin ? 'max-w-md' : 'max-w-5xl'} w-full mx-auto rounded-md relative`}>
        <div className="bg-blue-900 text-white text-center py-3 rounded-t-md">
          <h2 className="text-lg font-semibold px-6">{modalTitle}</h2>
        </div>
        <div className={`my-6 grid ${isAdmin ? 'grid-cols-1' : 'grid-cols-2'} gap-4`}>
          <div>
            <label htmlFor="nombreUsuario" className="block text-sm font-medium text-gray-700">
              Nombre de usuario:
            </label>
            <Input
              id="nombreUsuario"
              name="nombreUsuario"
              type="text"
              placeholder="Ingrese el nombre de usuario"
              value={formData.nombreUsuario}
              onChange={handleChange}
              readOnly={!!selectedRow}
              className="mt-1 w-full"
            />
          </div>
          <div>
            <label htmlFor="contraseña" className="block text-sm font-medium text-gray-700">
              Contraseña:
            </label>
            <Input
              id="contraseña"
              name="contraseña"
              type="password"
              placeholder="Ingrese la contraseña"
              value={formData.contraseña}
              onChange={handleChange}
              className="mt-1 w-full"
            />
          </div>
          <div>
            <label htmlFor="estado" className="block text-sm font-medium text-gray-700">
              Estado:
            </label>
            <OptionsList
              id="estado"
              name="estado"
              placeholder="Seleccione el estado"
              options={estadosOptions}
              value={estadosOptions.find(opt => opt.value === formData.estado) || null}
              onChange={(option) =>
                setFormData((prevState) => ({ ...prevState, estado: option.value }))
              }
              extraClasses="mt-1 w-full"
            />
          </div>
          <div>
            <label htmlFor="rol" className="block text-sm font-medium text-gray-700">
              Rol:
            </label>
            <OptionsList
              id="rol"
              name="rol"
              placeholder="Seleccione el rol"
              options={rolesOptions}
              value={rolesOptions.find(opt => opt.value === formData.rol) || null}
              onChange={(option) =>
                setFormData((prevState) => ({ ...prevState, rol: option.value }))
              }
              extraClasses="mt-1 w-full"
            />
          </div>

          {isTwoColumn && (
            <>
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                  Nombre:
                </label>
                <Input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Ingrese el nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
              <div>
                <label htmlFor="apellido" className="block text-sm font-medium text-gray-700">
                  Apellido:
                </label>
                <Input
                  id="apellido"
                  name="apellido"
                  type="text"
                  placeholder="Ingrese el apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
              <div>
                <label htmlFor="correo" className="block text-sm font-medium text-gray-700">
                  Correo:
                </label>
                <Input
                  id="correo"
                  name="correo"
                  type="email"
                  placeholder="Ingrese el correo"
                  value={formData.correo}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
              <div>
                <label htmlFor="codigo" className="block text-sm font-medium text-gray-700">
                  Codigo:
                </label>
                <Input
                  id="codigo"
                  name="codigo"
                  type="text"
                  placeholder="Ingrese el codigo"
                  value={formData.codigo}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
              <div>
                <label htmlFor="organizacion" className="block text-sm font-medium text-gray-700">
                  Organización:
                </label>
                <Input
                  id="organizacion"
                  name="organizacion"
                  type="text"
                  placeholder="Ingrese la organizacion"
                  value={formData.organizacion}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
              <div>
                <label htmlFor="contacto" className="block text-sm font-medium text-gray-700">
                  Teléfono:
                </label>
                <Input
                  id="contacto"
                  name="contacto"
                  type="text"
                  placeholder="Ingrese el teléfono"
                  value={formData.contacto}
                  onChange={handleChange}
                  className="mt-1 w-full"
                />
              </div>
            </>
          )}
        </div>
        <div className="flex justify-end mt-4">
          <button onClick={onCancel} className="bg-red-500 text-white px-4 py-2 rounded-md mr-2">
            Cancelar
          </button>
          <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded-md">
            {selectedRow ? 'Guardar Cambios' : 'Registrar'}
          </button>
        </div>
      </div>
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 w-md mx-auto rounded-md">
            <h2 className="text-lg font-semibold mb-4">¡Éxito!</h2>
            <p>El usuario ha sido {selectedRow ? 'actualizado' : 'registrado'} exitosamente.</p>
            <button onClick={handleCloseSuccessModal} className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4">
              Aceptar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModalRegistroAdmin;
