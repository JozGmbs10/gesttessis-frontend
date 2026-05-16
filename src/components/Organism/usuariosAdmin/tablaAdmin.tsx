import React, {  useMemo, useState } from 'react';
import ModalRegistroAdmin from './registroAdmin';
import {  ChevronLeft, ChevronRight,  Plus, Search,  } from 'lucide-react';
import { useUserManagement } from '../../../services/UserService';
import { UserAvatar } from './UsuarioAvatar';
import { StatusBadge } from './Acciones/Estado';
import { ActionButtons } from './Acciones/Botones';

const rolesDisponibles = [
  { value: 'admin', label: 'Administrador' },
  { value: 'user', label: 'Usuario' }
];

const TablaAdmin: React.FC = () => {
  const {
    isModalOpen,
    selectedRow,
    usuarios,
    fotoUrls,
    rolSeleccionado,
    setRolSeleccionado,
    handleOpenModal,
    handleCloseModal,
    handleDeleteUser,
    handleCamera,
    fetchUsuarios,
    cargarFoto
  } = useUserManagement();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredUsers = useMemo(() => {
    return usuarios.filter(user =>
      user.nombreUsuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.rol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [usuarios, searchTerm]);

  const totalPages = useMemo(() => Math.ceil(filteredUsers.length / itemsPerPage), [filteredUsers.length]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h2>
          <span className="text-sm text-gray-500">{filteredUsers.length} usuarios encontrados</span>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Seleccionar Rol</label>
              <select
                value={rolSeleccionado}
                onChange={(e) => {
                  setRolSeleccionado(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all"
              >
                {rolesDisponibles.map(rol => (
                  <option key={rol.value} value={rol.value}>{rol.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Buscar Usuario</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar por nombre o rol..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 border bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => handleOpenModal(null)}
                className="w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5 mr-2" />
                Agregar Usuario
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="hidden sm:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foto</th>
                  <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre Usuario</th>
                  <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                  <th className="p-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {paginatedUsers.map(usuario => (
                  <tr key={usuario.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 whitespace-nowrap">
                      <UserAvatar 
                        usuario={usuario}
                        fotoUrl={fotoUrls[usuario.id]} 
                        onLoadPhoto={() => cargarFoto(usuario.id, usuario.foto!)} 
                      />
                    </td>
                    <td className="p-4 whitespace-nowrap text-sm font-medium text-gray-900">{usuario.nombreUsuario}</td>
                    <td className="p-4 whitespace-nowrap">
                      <StatusBadge active={usuario.estado} />
                    </td>
                    <td className="p-4 whitespace-nowrap text-sm text-gray-700">{usuario.rol}</td>
                    <td className="p-4 whitespace-nowrap">
                      <ActionButtons 
                        usuario={usuario}
                        onEdit={() => handleOpenModal(usuario)}
                        onDelete={() => handleDeleteUser(usuario.id)}
                        onUploadPhoto={() => handleCamera(usuario)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="block sm:hidden">
            {paginatedUsers.map(usuario => (
              <div key={usuario.id} className="border-b p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <UserAvatar 
                    usuario={usuario}
                    fotoUrl={fotoUrls[usuario.id]} 
                    onLoadPhoto={() => cargarFoto(usuario.id, usuario.foto!)} 
                  />
                  <div>
                    <div className="font-medium">{usuario.nombreUsuario}</div>
                    <div className="text-sm text-gray-500">{usuario.rol}</div>
                  </div>
                </div>
                <div className="mb-3">
                  <StatusBadge active={usuario.estado} />
                </div>
                <div className="flex gap-2">
                  <ActionButtons 
                    usuario={usuario}
                    onEdit={() => handleOpenModal(usuario)}
                    onDelete={() => handleDeleteUser(usuario.id)}
                    onUploadPhoto={() => handleCamera(usuario)}
                    isMobile={true}
                  />
                </div>
              </div>
            ))}
          </div>

          {filteredUsers.length > 0 ? (
            <div className="p-4 bg-gray-50 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-700">
                  Mostrando <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> - <span className="font-medium">{Math.min(currentPage * itemsPerPage, filteredUsers.length)}</span> de <span className="font-medium">{filteredUsers.length}</span> resultados
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button 
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
                    disabled={currentPage === 1} 
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50 hover:bg-gray-100 transition-colors flex items-center"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Anterior
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentPage(idx + 1)} 
                      className={`w-10 h-8 rounded-lg text-sm transition-colors ${
                        currentPage === idx + 1 
                          ? 'bg-blue-600 text-white' 
                          : 'border hover:bg-gray-100'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button 
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
                    disabled={currentPage === totalPages} 
                    className="px-3 py-1 border rounded-lg text-sm disabled:opacity-50 hover:bg-gray-100 transition-colors flex items-center"
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <div className="mb-2">No se encontraron usuarios</div>
              <div className="text-sm">Intenta con otros criterios de búsqueda</div>
            </div>
          )}
        </div>
      </div>
      
      {isModalOpen && (
        <ModalRegistroAdmin 
          selectedRow={selectedRow} 
          onCancel={handleCloseModal} 
          onSuccess={fetchUsuarios} 
        />
      )}
    </div>
  );
};

export { TablaAdmin, useUserManagement, rolesDisponibles };