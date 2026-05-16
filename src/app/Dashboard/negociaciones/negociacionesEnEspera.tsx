import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import OptionsList from "../../../components/Atoms/optionsList/OptionsList";
import Search from "../../../components/Atoms/search";
import NoDataMessage from "../../../components/Atoms/reactDataTableComponent/noDataMessage";
import { customStyles } from "../../../utils/dataTableStyles";
import Loader from "../../../components/Atoms/Loader";
import seeIcon from "../../../img/icon-view.svg"
import toast from "react-hot-toast";
import { useUserStore } from "../../../store/userStore";

// Hook para detectar vista móvil
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return isMobile;
};

interface Informes {
  fechaInicio?: string;
  accion?: string;
  resultado?: string;
  fechaSiguiente?: string;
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
  informes: string | Informes;
  nombreNegociante: string;
  objetivoPrincipal: string;
  necesidad: string;
}

const paginationComponentOptions = {
  rowsPerPageText: "Filas por página:",
  rangeSeparatorText: "de",
  selectAllRowsItem: false,
};

const NegociacionesEnEspera = () => {
  const options = [
    { label: "Código de la Tesis", value: "Código de la Tesis" },
    { label: "Código del Agente Externo", value: "Código del Agente Externo" },
    { label: "Fecha de Emisión", value: "Fecha de Emisión" },
    { label: "Estado", value: "Estado" },
  ];

  const [data, setData] = useState<Negociaciones[]>([]);
  const [selectedNegociacion, setSelectedNegociacion] = useState<Negociaciones | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [clearSearch, setClearSearch] = useState(false);
  const [optionSelected, setOptionSelected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const user = useUserStore((state) => state.user);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchNegociaciones = async () => {
      const token = sessionStorage.getItem("token");
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/tn/api/negociaciones/espera`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const result = await response.json();
        if (Array.isArray(result)) {
          setData(result);
        } else if (result.data && Array.isArray(result.data)) {
          setData(result.data);
        } else {
          setData([]);
        }
      } catch (error) {
        console.error("Error detallado:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNegociaciones();
  }, []);

  const columns = [
    {
      name: "Código de Tesis",
      selector: (row: Negociaciones) => row.codigoTesis,
      sortable: true,
    },
    {
      name: "Código Negociante",
      selector: (row: Negociaciones) => row.codigoAgenteExterno,
      sortable: true,
    },
    {
      name: "Fecha de Emisión",
      selector: (row: Negociaciones) => row.fechaRegistroNegociacion,
      sortable: true,
    },
    {
      name: "Estado",
      selector: (row: Negociaciones) => row.estado,
      sortable: true,
    },
    {
      name: "Seguimiento",
      width: "8rem",
      cell: (row: Negociaciones) => (
        <div className="w-full flex justify-center">
          <button
            className="btn btn-square edit-btn"
            onClick={() => handleViewSeguimiento(row)}
          >
            <img src={seeIcon} alt="Ver Seguimiento" />
          </button>
          <button
            className="btn btn-square edit-btn"
            onClick={() => handlePickSeguimiento(row)}
          >
            <p className="text-black text-2xl pb-1">+</p>
          </button>
        </div>
      ),
    },
  ];

  const handleViewSeguimiento = (negociacion: Negociaciones) => {
    setSelectedNegociacion(negociacion);
    openModal("modal-negociacion-state");
  };

  const handlePickSeguimiento = (negociacion: Negociaciones) => {
    setSelectedNegociacion(negociacion);
    openModal("modal-negociacion-pick");
  };

  const openModal = (modalId: string) => {
    const dialog = document.getElementById(modalId) as HTMLDialogElement;
    dialog?.showModal();
  };

  const closeModal = (modalId: string) => {
    const dialog = document.getElementById(modalId) as HTMLDialogElement;
    dialog?.close();
    setSelectedNegociacion(null);
  };

  const handlePickNegociacionConfirm = async () => {
    const token = sessionStorage.getItem("token");
    const userCodigo = user?.codigo;
    if (!selectedNegociacion || !userCodigo || !token) {
      toast.error("Información requerida no disponible")
      return;
    }
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/tn/api/negociaciones/pick/${selectedNegociacion.id}?codigoIntermediario=${userCodigo}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!response.ok) {
        let errorMsg = "Error al actualizar la selección";
        try {
          const errorData = await response.json();
          if (errorData?.message) {
            errorMsg = errorData.message;
          }
        } catch (err) {
          console.log("No se pudo parsear el JSON de error:", err);
        }
        toast.error(errorMsg);
        return;
      }
      toast.success("Negociación seleccionada correctamente");
      const updatedData = data.filter((item) => item.id !== selectedNegociacion.id);
      setData(updatedData);
    } catch (error) {
      console.error("Error en la petición:", error);
      toast.error("Error al actualizar el seguimiento");
    } finally {
      closeModal("modal-negociacion-pick");
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleSelectOption = (option: { label: string; value: string }) => {
    setSelectedOption(option);
    setClearSearch(true);
    setSearchTerm("");
    setOptionSelected(true);
  };

  const handleClearComplete = () => {
    setClearSearch(false);
  };

  const filteredData = data.filter((negociacion) => {
    switch (selectedOption.value) {
      case "Código de la Tesis":
        return negociacion.codigoTesis.toLowerCase().includes(searchTerm.toLowerCase());
      case "Código del Agente Externo":
        return negociacion.codigoAgenteExterno.toLowerCase().includes(searchTerm.toLowerCase());
      case "Fecha de Emisión":
        return negociacion.fechaRegistroNegociacion.includes(searchTerm);
      case "Estado":
        return negociacion.estado.toLowerCase().includes(searchTerm.toLowerCase());
      default:
        return false;
    }
  });

  // Renderizado en cards para móviles
  const renderCard = (row: Negociaciones) => (
    <div key={row.id} className="bg-white rounded shadow p-4 mb-4">
      <h3 className="font-semibold text-lg mb-2">{`Código de Tesis: ${row.codigoTesis}`}</h3>
      <div className="flex flex-col gap-1 mb-2">
        <span className="bg-gray-50 text-gray-700 px-2 py-1 rounded text-sm font-medium">
          Código Negociante: {row.codigoAgenteExterno}
        </span>
        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm font-medium">
          Fecha de Emisión: {row.fechaRegistroNegociacion}
        </span>
        <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-sm font-medium">
          Estado: {row.estado}
        </span>
      </div>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => handleViewSeguimiento(row)}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors text-sm"
        >
          <img src={seeIcon} alt="Ver" className="w-4 h-4 mr-1" />
          Ver
        </button>
        <button
          onClick={() => handlePickSeguimiento(row)}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-red-50 text-red-700 rounded hover:bg-red-100 transition-colors text-sm"
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col justify-start items-center bg-gray-100 w-full p-4">
      <h2 className="text-2xl font-bold text-black mb-4">Negociaciones Pendientes</h2>
      <p className="self-start text-gray-700 mb-4">
        Aquí se muestran todas las negociaciones en espera. Como intermediario puede asignarse una negociación para que le dé seguimiento.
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
          {optionSelected
            ? filteredData.map((row) => renderCard(row))
            : data.map((row) => renderCard(row))}
        </div>
      ) : (
        <div className="w-full rounded-lg overflow-hidden shadow-sm">
          <DataTable
            columns={columns}
            data={optionSelected ? filteredData : data}
            customStyles={customStyles}
            persistTableHead={true}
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

      {/* Modal Información de la negociación */}
      <dialog id="modal-negociacion-state" className="modal my-modal">
        <div className="modal-box space-y-4 bg-gray-100 max-w-2xl mx-auto flex flex-col">
          <h3 className="font-bold text-lg">Información de la negociación</h3>
          {selectedNegociacion ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold">Código de Tesis:</p>
                <p>{selectedNegociacion.codigoTesis || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Código del Negociante:</p>
                <p>{selectedNegociacion.codigoAgenteExterno || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Fecha de Registro:</p>
                <p>{selectedNegociacion.fechaRegistroNegociacion || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Fecha de Inicio:</p>
                <p>{selectedNegociacion.fechaInicio || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Fecha Final:</p>
                <p>{selectedNegociacion.fechaFinal || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Presupuesto Acordado:</p>
                <p>{selectedNegociacion.presupuestoAcordado || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Unidad de Presupuesto:</p>
                <p>{selectedNegociacion.unidadPresupuesto || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Informes:</p>
                {selectedNegociacion.informes && typeof selectedNegociacion.informes === "object" ? (
                  <div>
                    <p>Fecha Inicio: {selectedNegociacion.informes.fechaInicio || "N/A"}</p>
                    <p>Acción: {selectedNegociacion.informes.accion || "N/A"}</p>
                    <p>Resultado: {selectedNegociacion.informes.resultado || "N/A"}</p>
                    <p>Fecha Siguiente: {selectedNegociacion.informes.fechaSiguiente || "N/A"}</p>
                  </div>
                ) : (
                  <p>{selectedNegociacion.informes || "N/A"}</p>
                )}
              </div>
              <div>
                <p className="font-semibold">Código del Intermediario:</p>
                <p>{selectedNegociacion.codigoIntermediario || "N/A"}</p>
              </div>
              <div>
                <p className="font-semibold">Nombre del Negociante:</p>
                <p>{selectedNegociacion.nombreNegociante || "N/A"}</p>
              </div>
              <div className="col-span-full">
                <p className="font-semibold">Objetivo Principal:</p>
                <p>{selectedNegociacion.objetivoPrincipal || "N/A"}</p>
              </div>
              <div className="col-span-full">
                <p className="font-semibold">Necesidad:</p>
                <p>{selectedNegociacion.necesidad || "N/A"}</p>
              </div>
            </div>
          ) : (
            <p>No se seleccionó ninguna negociación.</p>
          )}
          <div className="col-span-full flex justify-center">
            <button
              className="btn my-btn-primary mx-0"
              onClick={() => closeModal("modal-negociacion-state")}
            >
              Cerrar
            </button>
          </div>
        </div>
      </dialog>

      {/* Modal Elegir negociación */}
      <dialog id="modal-negociacion-pick" className="modal my-modal">
        <div className="modal-box space-y-4 bg-gray-100 max-w-md mx-auto flex flex-col">
          <h3 className="font-bold text-lg">Elegir negociación</h3>
          {selectedNegociacion && (
            <div className="space-y-2">
              <div className="flex">
                <p className="font-semibold">Código de tesis:&nbsp;</p>
                <p>{selectedNegociacion.codigoTesis}</p>
              </div>
              <div className="flex">
                <p className="font-semibold">Código del negociante:&nbsp;</p>
                <p>{selectedNegociacion.codigoAgenteExterno}</p>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-2 mb-6 w-fit">
            <p className="font-semibold">
              La negociación seleccionada se le será asignada para dar seguimiento. ¿Desea continuar?
            </p>
          </div>
          <div className="col-span-full flex justify-around">
            <button
              className="btn my-btn-delete mx-0"
              onClick={() => closeModal("modal-negociacion-pick")}
            >
              Cerrar
            </button>
            <button
              className="btn my-btn-primary2"
              onClick={handlePickNegociacionConfirm}
            >
              Confirmar
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default NegociacionesEnEspera;
