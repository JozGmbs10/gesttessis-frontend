import { useCallback, useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Usuario } from "../interfaces/User";
/*
const rolesDisponibles = [
  { label: 'Administrador', value: 'Administrador' },
  { label: 'Intermediario', value: 'Intermediario' },
];*/


const getToken = () => sessionStorage.getItem('token') || '';


export const useUserManagement = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<Usuario | null>(null);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [fotoUrls, setFotoUrls] = useState<Record<string, string>>({});
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [rolSeleccionado, setRolSeleccionado] = useState('Administrador');

  const fetchUsuarios = async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL;

      const token = getToken();
      console.log(`Token disponible: ${token ? 'Sí' : 'No'} (longitud: ${token.length})`);

      const response = await fetch(`${baseUrl}/u/api/admin/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });



      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          console.error('Error de autenticación o autorización');
        } else if (response.status === 500) {
          console.error('Error interno del servidor. Verifica los logs del backend.');
        }
        throw new Error(`Error al obtener usuarios: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log(`Usuarios obtenidos: ${data.length}`);
      setUsuarios(data);

      setImageErrors({});
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      Swal.fire('Error', 'No se pudieron cargar los usuarios. Inténtalo de nuevo más tarde.', 'error');
    }
  };

  const cargarFoto = useCallback(async (userId: string, fotoId?: string) => {
    try {
      console.log(fotoId)
      console.log(`Intentando cargar foto para usuario: ${userId}`);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/u/api/auth/image/${userId}`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${getToken()}` },
      });

      if (!response.ok) {
        console.error(`Error al cargar foto: ${response.status} ${response.statusText}`);
        throw new Error('No se pudo obtener la foto');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      console.log(`Foto cargada exitosamente para: ${userId}`);
      setFotoUrls(prev => ({ ...prev, [userId]: url }));
    } catch (error) {
      console.error('Error al cargar foto para usuario:', userId, error);
      setImageErrors(prev => ({ ...prev, [userId]: true }));

    }
  }, []);


  const handleOpenModal = useCallback((row: Usuario | null = null) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedRow(null);
  }, []);


  const handleDeleteUser = useCallback(async (id: string) => {
    const confirmResult = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (confirmResult.isConfirmed) {
      try {
        const baseUrl = rolSeleccionado === 'Administrador'
          ? `${import.meta.env.VITE_API_URL}/u/api/admin/${id}`
          : `${import.meta.env.VITE_API_URL}/u/api/intermediarios/${id}`;

        const response = await fetch(baseUrl, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${getToken()}` },
        });

        if (response.ok) {
          Swal.fire('Eliminado', 'El usuario ha sido eliminado', 'success');
          fetchUsuarios();
        } else {
          throw new Error();
        }
      } catch (error) {
        Swal.fire('Error', 'No se pudo eliminar el usuario', 'error');
      }
    }
  }, [rolSeleccionado, fetchUsuarios]);


  const handleCamera = useCallback(async (usuario: Usuario) => {
    if (!usuario.id) {
      Swal.fire('Error', 'No hay usuario seleccionado para subir foto', 'error');
      return;
    }
    const { value: file } = await Swal.fire({
      title: 'Subir Foto',
      input: 'file',
      inputAttributes: {
        accept: 'image/png, image/jpeg',
        'aria-label': 'Sube tu foto'
      },
      showCancelButton: true,
      confirmButtonText: 'Subir',
      cancelButtonText: 'Cancelar',
      preConfirm: (file) => {
        if (file) {
          const validTypes = ['image/png', 'image/jpeg'];
          if (!validTypes.includes(file.type)) {
            Swal.showValidationMessage('Solo se permiten archivos PNG o JPG');
            return false;
          }
          if (file.size > 10 * 1024 * 1024) {
            Swal.showValidationMessage('El archivo no puede superar los 10MB');
            return false;
          }
          return file;
        } else {
          Swal.showValidationMessage('Por favor selecciona un archivo');
          return false;
        }
      }
    });
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('id', usuario.id);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/u/api/auth/image/upload`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${getToken()}` },
          body: formData
        });
        if (response.ok) {
          Swal.fire('Éxito', 'La foto ha sido subida correctamente', 'success');
          // Clear the cached URL for this user
          setFotoUrls(prev => {
            const newUrls = { ...prev };
            delete newUrls[usuario.id];
            return newUrls;
          });
          fetchUsuarios();
        } else {
          throw new Error();
        }
      } catch {
        Swal.fire('Error', 'No se pudo subir la foto', 'error');
      }
    }
  }, [fetchUsuarios]);


  useEffect(() => {
    fetchUsuarios();
  }, [rolSeleccionado]);

  useEffect(() => {
    usuarios.forEach(usuario => {
      if (!fotoUrls[usuario.id] && !imageErrors[usuario.id]) {
        cargarFoto(usuario.id);
      }
    });
  }, [usuarios, fotoUrls, imageErrors, cargarFoto]);

  return {
    isModalOpen,
    selectedRow,
    usuarios,
    fotoUrls,
    imageErrors,
    rolSeleccionado,
    setRolSeleccionado,
    handleOpenModal,
    handleCloseModal,
    handleDeleteUser,
    handleCamera,
    fetchUsuarios,
    cargarFoto
  };
};
