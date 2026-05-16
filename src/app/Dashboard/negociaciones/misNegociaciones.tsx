import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import OptionsList from "../../../components/Atoms/optionsList/OptionsList";
import Search from "../../../components/Atoms/search";
import NoDataMessage from "../../../components/Atoms/reactDataTableComponent/noDataMessage";
import { customStyles } from "../../../utils/dataTableStyles";
import Loader from "../../../components/Atoms/Loader";
import { ApiResponse } from "../../../interfaces/api";
import editIcon from "../../../img/edit_square.svg";
import Input from "../../../components/Atoms/Input";
import toast from "react-hot-toast";
import { useUserStore } from "../../../store/userStore";

// Hook para detectar si estamos en móvil
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
};

interface Informes {
  fechaInicio: string;
  accion: string;
  resultado: string;
  fechaSiguiente: string;
}

interface Negociaciones {
  id: string;
  codigo: string;
  codigoTesis: string;
  codigoAgenteExterno: string;
  codigoIntermediario: string;
  fechaRegistroNegociacion: string;
  estado: string;
  fechaInicio: string;
  fechaFinal: string;
  presupuestoAcordado: string;
  unidadPresupuesto: string;
  informes: Informes[] | null;
  nombreNegociante: string;
  objetivoPrincipal: string;
  necesidad: string;
}

interface NegocianteInfo {
  usuario_id: string;
  nombreUsuario: string;
  estado: string;
  rol: string;
  nombre: string;
  apellido: string;
  codigo: string;
  organizacion: string;
  correo: string;
  contacto: string;
}

const paginationComponentOptions = {
  rowsPerPageText: 'Filas por página:',
  rangeSeparatorText: 'de',
  selectAllRowsItem: false,
};

const MisNegociaciones = () => {
  const user = useUserStore((state) => state.user);
  const isMobile = useIsMobile();

  const closeModal = (modalId: string) => {
    const modal = document.getElementById(modalId) as HTMLDialogElement;
    if (modal) modal.close();
  };

  const openModal = (modalId: string) => {
    const modal = document.getElementById(modalId) as HTMLDialogElement;
    if (modal) modal.showModal();
  };

  const options = [
    { label: 'Código de la Negociación', value: 'Código de la Negociación' },
    { label: 'Código de la Tesis', value: 'Código de la Tesis' },
    { label: 'Código del Agente Externo', value: 'Código del Agente Externo' },
    { label: 'Fecha de Emisión', value: 'Fecha de Emisión' },
    { label: 'Estado', value: 'Estado' },
  ];

  const [data, setData] = useState<Negociaciones[]>([]);
  const [selectedNegociacion, setSelectedNegociacion] = useState<Negociaciones | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [clearSearch, setClearSearch] = useState(false);
  const [optionSelected, setOptionSelected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // Para la edición de seguimiento
  const [editableData, setEditableData] = useState<Negociaciones | null>(null);
  const [originalData, setOriginalData] = useState<Negociaciones | null>(null);
  // Para crear un nuevo informe
  const [informe, setInforme] = useState<Informes>({
    fechaInicio: '',
    accion: '',
    resultado: '',
    fechaSiguiente: '',
  });
  // Datos del negociador (cuando se consulta información)
  const [negocianteData] = useState<NegocianteInfo | null>(null);

  // Fetch de negociaciones
  useEffect(() => {
    if (!user) return;
    const fetchNegociaciones = async () => {
      const token = sessionStorage.getItem('token');
      setIsLoading(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/tn/api/negociaciones/intermediarios/${user.codigo}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
          }
        );

        const result: ApiResponse<Negociaciones[]> = await response.json();

        if (!response.ok) {
          console.error('Error en la respuesta:', result.message || 'No se pudo obtener las negociaciones');
          return;
        }

        setData(result.data || []);
      } catch (error) {
        console.error('Error al obtener las negociaciones:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNegociaciones();
  }, [user]);

  // Cuando se selecciona una negociación para editar seguimiento
  useEffect(() => {
    if (selectedNegociacion) {
      setEditableData(selectedNegociacion);
      setOriginalData(selectedNegociacion);
    }
  }, [selectedNegociacion]);

  // Reemplaza valores null para renderizado
  const replaceNullValues = (items: Negociaciones[]) => {
    return items.map((item) => {
      const newItem: any = { ...item };
      for (const key in newItem) {
        if (newItem[key] === null) {
          newItem[key] = 'Información no disponible';
        }
      }
      return newItem;
    });
  };

  // Filtrado de datos
  const filteredData = data.filter((negociacion) => {
    switch (selectedOption.value) {
      case 'Código de la Negociación':
        return negociacion.codigo.includes(searchTerm);
      case 'Código de la Tesis':
        return negociacion.codigoTesis.toLowerCase().includes(searchTerm.toLowerCase());
      case 'Código del Agente Externo':
        return negociacion.codigoAgenteExterno.toLowerCase().includes(searchTerm.toLowerCase());
      case 'Fecha de Emisión':
        return negociacion.fechaRegistroNegociacion.includes(searchTerm);
      case 'Estado':
        return negociacion.estado.toLowerCase().includes(searchTerm.toLowerCase());
      default:
        return false;
    }
  });

  const dataForRender = optionSelected ? replaceNullValues(filteredData) : replaceNullValues(data);

  // Manejo de campos en la edición de seguimiento
  const handleFieldChange = (field: keyof Negociaciones, value: string) => {
    if (editableData) {
      setEditableData({ ...editableData, [field]: value });
    }
  };

  // Manejo de cambios en el informe
  const handleInformeChange = (field: keyof Informes, value: string) => {
    setInforme({ ...informe, [field]: value });
  };

  // Actualización de la negociación (seguimiento)
  const handleUpdateStateConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editableData || !originalData) return;
    const modifiedData: Negociaciones = { ...originalData, ...editableData };

    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/negociaciones/${selectedNegociacion?.codigo}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(modifiedData),
        }
      );
      if (response.ok) {
        toast.success("Negociación actualizada con éxito");
        setData((prevData) =>
          prevData.map((item) => (item.id === modifiedData.id ? modifiedData : item))
        );
      } else {
        toast.error("Error al actualizar la negociación");
      }
    } catch (error) {
      toast.error("Error al conectar con el servidor");
    } finally {
      setEditableData(null);
      setOriginalData(null);
      closeModal('modal-negociacion-state');
    }
  };

  // Guardar nuevo informe de seguimiento
  const handleSaveInforme = async (e: React.FormEvent) => {
    e.preventDefault();
    const { fechaInicio, accion, resultado, fechaSiguiente } = informe;
    if (!fechaInicio || !accion || !resultado || !fechaSiguiente) return;
    if (!selectedNegociacion) return;
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/negociacion/seguimiento/${selectedNegociacion.id}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(informe),
        }
      );
      if (response.ok) {
        toast.success("Informe guardado con éxito");
        // Actualiza el array de informes de la negociación
        setData((prevData) =>
          prevData.map((negociacion) =>
            negociacion.id === selectedNegociacion.id
              ? {
                ...negociacion,
                informes: negociacion.informes
                  ? [...negociacion.informes, { ...informe }]
                  : [{ ...informe }],
              }
              : negociacion
          )
        );
        setInforme({ fechaInicio: '', accion: '', resultado: '', fechaSiguiente: '' });
        closeModal('modal-nuevo-informe');
      } else {
        toast.error("Error al guardar el informe");
      }
    } catch (error) {
      toast.error("Error al crear informe");
    }
  };

  // Búsqueda y filtros
  const handleSearch = (term: string) => setSearchTerm(term);
  const handleSelectOption = (option: { label: string; value: string }) => {
    setSelectedOption(option);
    setClearSearch(true);
    setSearchTerm('');
    setOptionSelected(true);
  };
  const handleClearComplete = () => setClearSearch(false);

  // Columnas para la tabla (versión escritorio)
  const columns = [
    {
      name: 'Código de Negociación',
      selector: (row: Negociaciones) => row.codigo,
      sortable: true,
    },
    {
      name: 'Código de Tesis',
      selector: (row: Negociaciones) => row.codigoTesis,
      sortable: true,
    },
    {
      name: 'Código Negociante',
      selector: (row: Negociaciones) => row.codigoAgenteExterno,
      sortable: true,
    },
    {
      name: 'Fecha de Emisión',
      selector: (row: Negociaciones) => row.fechaRegistroNegociacion,
      sortable: true,
    },
    {
      name: 'Estado',
      selector: (row: Negociaciones) => row.estado,
      sortable: true,
    },
    {
      name: 'Seguimiento',
      width: '8rem',
      cell: (row: Negociaciones) => (
        <div className="flex justify-center">
          <button
            className="btn btn-square edit-btn"
            onClick={() => {
              setSelectedNegociacion(row);
              openModal('modal-negociacion-state');
            }}
          >
            <img src={editIcon} alt="Editar Seguimiento" />
          </button>
        </div>
      ),
    },
  ];

  // Renderizado de "cards" para móviles
  const renderCard = (row: Negociaciones) => (
    <div key={row.id} className="bg-white rounded shadow p-4 mb-4">
      <h3 className="font-semibold text-base mb-2">
        Código de Negociación: {row.codigo}
      </h3>
      <div className="flex flex-col gap-1">
        <span className="bg-gray-50 text-gray-700 px-2 py-1 rounded text-sm">
          Código de Tesis: {row.codigoTesis}
        </span>
        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm">
          Código Negociante: {row.codigoAgenteExterno}
        </span>
        <span className="bg-yellow-50 text-yellow-800 px-2 py-1 rounded text-sm">
          Fecha de Emisión: {row.fechaRegistroNegociacion}
        </span>
        <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-sm">
          Estado: {row.estado}
        </span>
      </div>
      <button
        className="mt-2 inline-flex items-center px-3 py-2 bg-blue-50 text-blue-700 rounded text-sm font-medium hover:bg-blue-100 transition-colors"
        onClick={() => {
          setSelectedNegociacion(row);
          openModal('modal-negociacion-state');
        }}
      >
        <img src={editIcon} alt="Editar Seguimiento" className="w-4 h-4 mr-1" />
        Editar Seguimiento
      </button>
    </div>
  );

  return (
    <div className="flex flex-col items-center bg-gray-100 w-full p-4 md:p-6">
      <h2 className="text-2xl font-bold text-black mb-4">Mis Negociaciones</h2>
      <p className="self-start text-gray-700 mb-6">
        Aquí se muestran todas las negociaciones asignadas a este usuario. Los
        cambios realizados en el seguimiento son permanentes, emplear esta
        función con cuidado.
      </p>

      <div className="flex flex-col md:flex-row justify-between w-full gap-4 mb-6">
        <OptionsList
          options={options}
          placeholder="Seleccione una opción"
          extraClasses="w-full md:w-64"
          onChange={handleSelectOption} value={null} />
        <Search
          extraClasses="w-full md:w-64"
          onSearch={handleSearch}
          clearSearch={clearSearch}
          onClearComplete={handleClearComplete}
        />
      </div>

      {isMobile ? (
        <div className="w-full">
          {dataForRender.map((row) => renderCard(row))}
        </div>
      ) : (
        <div className="w-full rounded-lg overflow-hidden shadow-sm">
          <DataTable
            columns={columns}
            data={dataForRender}
            customStyles={customStyles}
            persistTableHead
            noDataComponent={<NoDataMessage />}
            pagination
            paginationComponentOptions={paginationComponentOptions}
            progressPending={isLoading}
            progressComponent={<Loader />}
            responsive
            dense
          />
        </div>
      )}

      {/* Modal: Editar Seguimiento de la Negociación */}
      <dialog id="modal-negociacion-state" className="modal my-modal">
        <div className="modal-box space-y-4 bg-gray-100 max-w-2xl mx-auto">
          <h3 className="font-bold text-lg mb-8">Editar Información de la Negociación</h3>
          {editableData ? (
            <form onSubmit={handleUpdateStateConfirm} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold pb-2">Código de Tesis</label>
                  <p className="pt-2">{editableData.codigoTesis}</p>
                </div>
                <div>
                  <label className="font-semibold pb-2">Código del Negociante</label>
                  <p className="pt-2">{editableData.codigoAgenteExterno}</p>
                </div>
                <div>
                  <label className="font-semibold pb-2">Fecha de Registro</label>
                  <p className="pt-2">{editableData.fechaRegistroNegociacion}</p>
                </div>
                <div>
                  <label className="font-semibold pb-2">Código del Intermediario</label>
                  <p className="pt-2">{editableData.codigoIntermediario}</p>
                </div>
                <div>
                  <label className="font-semibold mb-1">Fecha de Inicio</label>
                  <Input
                    type="date"
                    value={editableData.fechaInicio}
                    onChange={(e) => handleFieldChange('fechaInicio', e.target.value)}
                  />
                </div>
                <div>
                  <label className="font-semibold mb-1">Fecha Final</label>
                  <Input
                    type="date"
                    value={editableData.fechaFinal}
                    onChange={(e) => handleFieldChange('fechaFinal', e.target.value)}
                  />
                </div>
                <div>
                  <label className="font-semibold mb-1">Presupuesto Acordado</label>
                  <Input
                    type="text"
                    value={editableData.presupuestoAcordado}
                    onChange={(e) => handleFieldChange('presupuestoAcordado', e.target.value)}
                  />
                </div>
                <div>
                  <label className="font-semibold mb-1">Unidad de Presupuesto</label>
                  <select
                    value={editableData.unidadPresupuesto}
                    onChange={(e) => handleFieldChange('unidadPresupuesto', e.target.value)}
                    className="w-full p-2 border rounded bg-white text-black focus:outline-none"
                  >
                    <option value="SOLES">SOLES</option>
                    <option value="DOLARES">DOLARES</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold mb-1">Objetivo Principal</label>
                <Input
                  type="text"
                  value={editableData.objetivoPrincipal}
                  onChange={(e) => handleFieldChange('objetivoPrincipal', e.target.value)}
                />
              </div>
              <div>
                <label className="font-semibold mb-1">Necesidad</label>
                <Input
                  type="text"
                  value={editableData.necesidad}
                  onChange={(e) => handleFieldChange('necesidad', e.target.value)}
                />
              </div>
              <section>
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-lg">Seguimiento de la Negociación</h3>
                  <button
                    type="button"
                    className="btn btn-square edit-btn"
                    onClick={() => openModal('modal-nuevo-informe')}
                  >
                    <p className="text-black text-2xl pb-1">+</p>
                  </button>
                </div>
                {/* Se muestra el DataTable de informes en escritorio y cards en móviles */}
                {isMobile ? (
                  <div className="space-y-4">
                    {Array.isArray(editableData.informes) && editableData.informes.length > 0 ? (
                      editableData.informes.map((inf, index) => (
                        <div key={index} className="bg-white rounded shadow p-2">
                          <p className="text-sm"><strong>Inicio:</strong> {inf.fechaInicio}</p>
                          <p className="text-sm"><strong>Acción:</strong> {inf.accion}</p>
                          <p className="text-sm"><strong>Resultado:</strong> {inf.resultado}</p>
                          <p className="text-sm"><strong>Siguiente:</strong> {inf.fechaSiguiente}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No hay informes.</p>
                    )}
                  </div>
                ) : (
                  <DataTable
                    columns={[
                      {
                        name: 'Fecha de Inicio',
                        selector: (row: Informes) => row.fechaInicio,
                        sortable: true,
                      },
                      {
                        name: 'Acción',
                        selector: (row: Informes) => row.accion,
                        sortable: true,
                      },
                      {
                        name: 'Resultado',
                        selector: (row: Informes) => row.resultado,
                        sortable: true,
                      },
                      {
                        name: 'Fecha Siguiente',
                        selector: (row: Informes) => row.fechaSiguiente,
                        sortable: true,
                      },
                    ]}
                    data={Array.isArray(editableData?.informes) && editableData.informes.length ? editableData.informes : []}
                    customStyles={customStyles}
                    persistTableHead
                    noDataComponent={<NoDataMessage />}
                    pagination
                    paginationComponentOptions={paginationComponentOptions}
                    progressPending={isLoading}
                    progressComponent={<Loader />}
                    responsive
                    dense
                  />
                )}
              </section>
              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  className="btn my-btn-delete"
                  onClick={() => closeModal('modal-negociacion-state')}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn my-btn-primary2">
                  Guardar Cambios
                </button>
              </div>
            </form>
          ) : (
            <p>No se seleccionó ninguna negociación.</p>
          )}
        </div>
      </dialog>

      {/* Modal: Nuevo Informe */}
      <dialog id="modal-nuevo-informe" className="modal my-modal">
        <div className="modal-box space-y-4 bg-gray-100 max-w-md mx-auto">
          <h3 className="font-bold text-lg mb-4">Nuevo Informe</h3>
          <form onSubmit={handleSaveInforme} className="space-y-4">
            <div>
              <label className="font-semibold mb-1">Fecha de Inicio</label>
              <Input
                type="date"
                placeholder="Fecha Inicio"
                onChange={(e) => handleInformeChange('fechaInicio', e.target.value)}
              />
            </div>
            <div>
              <label className="font-semibold mb-1">Acción Realizada</label>
              <Input
                type="text"
                placeholder="Acción"
                onChange={(e) => handleInformeChange('accion', e.target.value)}
              />
            </div>
            <div>
              <label className="font-semibold mb-1">Resultado</label>
              <Input
                type="text"
                placeholder="Resultado"
                onChange={(e) => handleInformeChange('resultado', e.target.value)}
              />
            </div>
            <div>
              <label className="font-semibold mb-1">Siguiente Fecha</label>
              <Input
                type="date"
                placeholder="Fecha Siguiente"
                onChange={(e) => handleInformeChange('fechaSiguiente', e.target.value)}
              />
            </div>
            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="btn my-btn-delete"
                onClick={() => closeModal('modal-nuevo-informe')}
              >
                Cancelar
              </button>
              <button type="submit" className="btn my-btn-primary2">
                Guardar cambios
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {/* Modal: Información del Negociante/Intermediario */}
      <dialog id="modal-informacion-negociante" className="modal my-modal">
        <div className="modal-box bg-white pt-0 px-0 max-w-lg mx-auto">
          <div className="bg-[var(--boton-primary-color)] p-4 pb-2">
            <h1 className="font-bold text-white text-lg mb-2 w-full">
              Información de {user?.role === 'AgenteExterno' ? 'Intermediario' : 'Negociante'}
            </h1>
          </div>
          <div className="space-y-4 p-6 px-8">
            <p>
              <strong>Nombre de Usuario:</strong> {negocianteData?.nombreUsuario || 'No disponible'}
            </p>
            <p>
              <strong>Nombre:</strong>{' '}
              {`${negocianteData?.nombre || 'No disponible'} ${negocianteData?.apellido || ''}`}
            </p>
            <p>
              <strong>Código:</strong> {negocianteData?.codigo || 'No disponible'}
            </p>
            <p>
              <strong>Organización:</strong> {negocianteData?.organizacion || 'No disponible'}
            </p>
            <p>
              <strong>Correo:</strong> {negocianteData?.correo || 'No disponible'}
            </p>
            <p>
              <strong>Contacto:</strong> {negocianteData?.contacto || 'No disponible'}
            </p>
          </div>
          <div className="flex justify-center gap-4 modal-action mt-0 mb-4">
            <button
              type="button"
              className="btn my-btn-delete"
              onClick={() => closeModal('modal-informacion-negociante')}
            >
              Cerrar
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default MisNegociaciones;
