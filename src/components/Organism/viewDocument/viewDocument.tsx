import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import backIcon from "../../../img/back.svg";
import InfoCard from "../../Atoms/card/infoCard";
import { ApiResponse } from "../../../interfaces/api";
import Input from "../../Atoms/Input";
import Loader from "../../Atoms/Loader";
import toast from "react-hot-toast";
import { TesisViewDocument } from "../../../interfaces/tesis";
import { useUserStore } from "../../../store/userStore";

interface Ideas {
  _id: string;
  _id_validada: string;
  codigo: string;
  nombre: string;
  objetivo: string;
  codigos_autores: string[];
  codigo_profesor: string;
  categorias: string[];
  subcategorias: string[];
  autorNombre?: string;
  asesorNombre?: string;
  impacto_social: string;
  fechaRegistro?: string;
  estado: string;
}

const ViewDocument: React.FC = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const { codigo, tipo } = useParams<{ codigo: string; tipo: string }>();
  const [documentData, setDocumentData] = useState<TesisViewDocument | Ideas | null>(null);
  const [loadingDocument, setLoadingDocument] = useState(true);
  const [codigoAlumno, setCodigoAlumno] = useState('');
  const negotiateModalRef = useRef<HTMLDialogElement>(null);
  const separateModalRef = useRef<HTMLDialogElement>(null);

  const fetchTesisInfo = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      toast.error('No se encontró el token de autenticación.');
      return;
    }

    const myHeaders = {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    };
    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
    };

    const url = tipo === "tesis"
      ? `${import.meta.env.VITE_API_URL}/tn/api/tesis/codigo/${codigo}`
      : `${import.meta.env.VITE_API_URL}/i/api/idea/registrada/by-codigo/${codigo}`;

    const validadaUrl = `${import.meta.env.VITE_API_URL}/i/api/idea/validada`;
    try {
      const response = await fetch(url, requestOptions);
      if (!response.ok) {
        throw new Error(`Error en la solicitud: ${response.status} - ${response.statusText}`);
      }
      const result = await response.json();

      if (tipo === "tesis") {
        setDocumentData(result[0] || null);
      } else {
        const ideaData = result.data || null;

        // Segundo fetch: Obtener lista de ideas validadas
        const validadaResponse = await fetch(validadaUrl, requestOptions);
        if (!validadaResponse.ok) {
          throw new Error(`Error al obtener ideas validadas: ${validadaResponse.status}`);
        }
        const validadaResult = await validadaResponse.json();
        console.log(validadaResult)
        console.log(ideaData._id)

        // Buscar el registro validado que coincida con el _id de la idea
        const validadaData = validadaResult.find((item: any) => item._id_registrada === ideaData._id);

        if (validadaData) {
          ideaData._id_validada = validadaData._id;
        } else {
          console.warn("No se encontró el campo '_id_validada' para la idea.");
        }

        setDocumentData(ideaData);
      }
    } catch (error) {
      console.error("Error al cargar la información del documento: ", error);
    } finally {
      setLoadingDocument(false);
    }
  };

  useEffect(() => {
    fetchTesisInfo();
  }, [codigo, tipo]);

  const isTesis = tipo === "tesis";
  const data = isTesis ? (documentData as TesisViewDocument) : (documentData as Ideas);

  // Datos específicos para el modal según el tipo de usuario
  const modalTitle = user?.role === "AgenteExterno" ? "Negociar Tesis" : "Realizar Petición";
  const modalContent = user?.role === "AgenteExterno"
    ? `¿Deseas iniciar una negociación para esta ${isTesis ? "tesis" : "idea"}?`
    : `¿Deseas realizar una petición sobre esta ${isTesis ? "tesis" : "idea"}?`;

  const handleModalSubmit = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      toast.error('No se encontró el token de autenticación.');
      return;
    }

    const dataId = isTesis ? (data as TesisViewDocument).id : (data as Ideas)._id_validada;
    const role = user?.role;
    if (role === "Alumno" || role === "Profesor") {
      const codigo_alumno_separador = (role === "Alumno") ? user?.codigo : codigoAlumno
      separateModalRef.current?.close();
      const submitPromise = fetch(`${import.meta.env.VITE_API_URL}/i/api/idea/separada`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          _id_validada: dataId,
          codigo_alumno_separador: codigo_alumno_separador,
        })
      }).then(async (response) => {
        if (!response.ok) {
          let errorResponse: ApiResponse;
          try {
            errorResponse = await response.json();
          } catch {
            throw new Error('Error al separar la idea, intente nuevamente.');
          }

          if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
          ) {
            throw new Error('Error al separar la idea. ' + errorResponse.message);
          } else {
            throw new Error('Error desconocido del servidor.');
          }
        }
      });

      toast.promise(
        submitPromise,
        {
          loading: 'Separando la idea...',
          success: 'Idea separada correctamente!',
          error: (err: Error) => err.message || 'Ocurrió un error al separar la idea.',
        }
      ).then(() => {
        setDocumentData((prevData) => {
          if (prevData && !isTesis) {
            return { ...prevData, estado: "separada" } as Ideas;
          }
          return prevData;
        });
      }).finally(() => {
        handleSeparateModalClose();
      });
    } else if (user?.role === "AgenteExterno") {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      const currentDate = now.toISOString().split('T')[0];
      const formData = new FormData();
      formData.append("tesisId", dataId);
      formData.append("codigoAgente", user.codigo);
      formData.append("fechaInicio", currentDate);

      negotiateModalRef.current?.close();
      const submitPromise = fetch(`${import.meta.env.VITE_API_URL}/tn/api/negociacion/iniciar`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      }).then(async (response) => {
        if (!response.ok) {
          let errorResponse: ApiResponse;
          try {
            errorResponse = await response.json();
          } catch {
            throw new Error('Error al iniciar la negociación, intente nuevamente.');
          }

          if (
            typeof errorResponse.success === 'boolean' &&
            typeof errorResponse.message === 'string'
          ) {
            throw new Error('Error al iniciar la negociación. ' + errorResponse.message);
          } else {
            throw new Error('Error desconocido del servidor.');
          }
        }
      });

      toast.promise(
        submitPromise,
        {
          loading: 'Iniciando la negociación...',
          success: 'Negociación iniciada correctamente!',
          error: (err: Error) => err.message || 'Ocurrió un error al iniciar la negociación.',
        }
      ).then(() => {
        // handleLimpiar();
      }).finally(() => {

      });
    }
  };

  const handleSeparateModalOpen = () => {
    separateModalRef.current?.showModal();
  };

  const handleSeparateModalClose = () => {
    setCodigoAlumno('')
    separateModalRef.current?.close();
  };

  const handleCodigoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCodigoAlumno(event.target.value);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const char = event.key;
    if (char < '0' || char > '9') {
      event.preventDefault();
    }
  };

  const isCodigoValid = codigoAlumno.length === 8;

  const handleNegotiateClick = () => {
    negotiateModalRef.current?.showModal();
  };

  const handleNegotiateCancel = () => {
    negotiateModalRef.current?.close();
  };

  return (
    <div className="flex flex-col md:flex-row gap-8  flex-1">
      {/* <Link className="btn btn-square btn-plus" to="/dashboard/publicaciones">
                <img src={backIcon} alt="Regresar" />
            </Link> */}
      <button className="btn btn-square btn-plus" onClick={() => navigate(-1)}>
        <img src={backIcon} alt="Regresar" />
      </button>
      {loadingDocument ? <div className="flex w-full justify-center"><Loader /></div> : (
        <>
          {documentData ? (
            <div className="flex flex-col gap-4 w-[90%] mx-auto">
              {/* Título */}
              <div className="card bg-[var(--button-primary-color)] text-white rounded-xl w-full mx-auto shadow-lg">
                <div className="card-body text-center py-4">
                  <h2 className="card-title text-xl justify-center">
                    {isTesis ? (data as TesisViewDocument).titulo : (data as Ideas).nombre}
                  </h2>
                  <p className="text-sm">
                    {isTesis
                      ? `Autores: ${(data as TesisViewDocument).codigoAutores?.join(", ") || "No autores available"}`
                      : `Código Autor: ${(data as Ideas).codigos_autores.join(", ") || "No código autor"}`
                    }
                  </p>
                </div>
              </div>

              {/* Información general */}
              <div className="grid grid-cols-1 md:grid-cols-[0.3fr_0.7fr] gap-4">
                <div className="flex flex-col gap-2 bg-white rounded-xl">
                  <InfoCard title="Estado" content={data.estado} />
                  <InfoCard title="Categorías" content={isTesis ? (data as TesisViewDocument).categoria : (data as Ideas).categorias.join(", ") || "No categories available"} />
                  <InfoCard title="Sub Categorías" content={isTesis ? (data as TesisViewDocument).subCategoria?.join(", ") || "No subcategories available" : (data as Ideas).subcategorias?.join(", ") || "No subcategories available"} />
                  {isTesis && <InfoCard title="Tecnologías" content={(data as TesisViewDocument).tecnologias?.join(", ") || "No technologies available"} />}
                </div>
                <div className="flex flex-col gap-2 bg-white rounded-xl">
                  {/* {isTesis && <InfoCard title="Palabras Clave" content={(data as TesisViewDocument).palabrasClave?.join(", ") || "No keywords available"} />} */}
                  {isTesis && <InfoCard title="Problema" content={(data as TesisViewDocument).problema} />}
                  <InfoCard title="Objetivo" content={data.objetivo} />
                  <InfoCard title="Impacto Social" content={isTesis ? (data as TesisViewDocument).aporteSocial : (data as Ideas).impacto_social} />
                </div>
              </div>

              {/* Botón de acción */}
              <div className="flex justify-center mt-6">
                {(user?.role === "Alumno" || user?.role === "Profesor") && tipo === "ideas" && (
                  <button
                    type="button"
                    className="btn my-btn-primary"
                    onClick={() => handleSeparateModalOpen()}
                    disabled={data.estado.toLowerCase() !== "aprobada"}
                  >
                    Realizar petición
                  </button>
                )}
                {user?.role === "AgenteExterno" && tipo === "tesis" && (
                  console.log("Estado del documento (formateado):", data?.estado?.trim()?.toLowerCase()),
                  console.log("Rol del usuario:", user?.role),
                  console.log("Tipo de documento:", tipo),
                  <button
                    type="button"
                    className="btn my-btn-primary"
                    onClick={() => handleNegotiateClick()}
                    disabled={data.estado.toLowerCase() !== "activo"}
                  >
                    Negociar
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-lg w-[80%] mx-auto bg-gradient-to-br from-slate-50 to-slate-100 shadow-lg p-8">
              <div className="flex h-32 justify-center items-center p-4 text-center text-gray-500">
                <p className="text-lg font-semibold">No se encontró el documento</p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal para separar una Idea */}
      <dialog ref={separateModalRef} id="separate-modal" className="modal !m-0">
        <div className="modal-box bg-white">
          <h3 className="font-bold text-lg">{modalTitle}</h3>
          <div className="text-sm md:text-base text-gray-700 space-y-4">
            <p>{modalContent}</p>
            {user?.role === "Profesor" && (
              <div className="flex items-center">
                <p>Código del alumno: </p>
                <Input id="codigo" name="codigo" type="text" inputMode="numeric" maxLength={8} className="!w-28 !ml-6" onChange={handleCodigoChange} onKeyPress={handleKeyPress} value={codigoAlumno}></Input>
              </div>
            )}
          </div>
          <div className="modal-action">
            <button className="btn" onClick={handleSeparateModalClose}>Cancelar</button>
            <button className="btn my-btn-primary2 mx-0" onClick={handleModalSubmit} disabled={user?.role === "Profesor" ? !isCodigoValid : false}>Confirmar</button>
          </div>
        </div>
      </dialog>

      {/* Modal para negociar una Tesis */}
      <dialog ref={negotiateModalRef} id="question-modal" className="modal !m-0">
        <div className="modal-box">
          <h3 className="font-bold text-lg">{modalTitle}</h3>
          <div className="text-sm md:text-base text-gray-700">
            <p>{modalContent}</p>
          </div>
          <div className="modal-action">
            <button className="btn" onClick={handleNegotiateCancel}>Cancelar</button>
            <button className="btn my-btn-primary2" onClick={() => handleModalSubmit()}>{user?.role === "AgenteExterno" ? "Iniciar Negociación" : "Enviar Petición"}</button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ViewDocument;
