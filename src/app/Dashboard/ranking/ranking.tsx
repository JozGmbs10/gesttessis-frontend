import { useEffect, useState } from "react";
import CardRanking from "../../../components/Atoms/CardRanking";
import Pagination from "../../../components/Atoms/Pagination";
import Loader from "../../../components/Atoms/Loader";
import Input from "../../../components/Atoms/Input";
import { ApiResponse } from "../../../interfaces/api";
import { useNavigate } from "react-router-dom";
import { IdeaRanking } from "../../../interfaces/idea";
import toast from "react-hot-toast";
import { escapeRegExp } from "../../../validations/allValidations";
import OptionsList from "../../../components/Atoms/optionsList/OptionsList";
import Search from "../../../components/Atoms/search";
interface Tesis {
  id: string;
  codigo: string;
  titulo: string;
  resumen: string;
  codigoAutores: string[];
  profesores: string[];
  categoria: string;
  subCategoria: string[];
  estado: string;
  autoresNombres?: string[];
  asesoresNombres?: string[];
  fechaPublicacion: string;
  puntaje: string;
  posicion: string;
}

const ITEMS_PER_PAGE = 10;
const Ranking = () => {
  // const { showAlert } = useAlert();
  const navigate = useNavigate();
  const [tesis, setTesis] = useState<Tesis[]>([]);
  const [ideas, setIdeas] = useState<IdeaRanking[]>([]);
  const [loadingTesis, setLoadingTesis] = useState(true);
  const [loadingIdeas, setLoadingIdeas] = useState(true);
  const [activeTab, setActiveTab] = useState("tesis");
  const [activePageTesis, setActivePageTesis] = useState(1);
  const [activePageIdeas, setActivePageIdeas] = useState(1);
  const [selectedOption, setSelectedOption] = useState<{ label: string; value: string } | undefined>();
  const [hasErrorOption, setHasErrorOption] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [clearSearch, setClearSearch] = useState(false);
  const [options, setOptions] = useState([
    { label: 'Título', value: 'titulo' },
    { label: 'Categoría', value: 'categoria' },
    { label: 'Subcategoría', value: 'subcategoría' },
  ]);
  const [puntaje, setPuntaje] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab) {
      const updatedOptions = [
        { label: 'Título', value: activeTab === 'tesis' ? 'titulo' : 'nombre' },
        { label: 'Categoría', value: activeTab === 'tesis' ? 'categoria' : 'categorias' },
        { label: 'Subcategoría', value: activeTab === 'tesis' ? 'subCategoria' : 'subcategorias' },
      ];
      setOptions(updatedOptions);

      if (selectedOption) {
        const newSelectedOption = updatedOptions.find(opt =>
          opt.label === selectedOption.label
        );
        if (newSelectedOption) {
          setSelectedOption(newSelectedOption);
        }
      }
    }
  }, [activeTab]);

  useEffect(() => {
    const fetchTesisRanking = async () => {
      const token = sessionStorage.getItem('token');
      try {
        const rankingResponse = await fetch(`${import.meta.env.VITE_API_URL}/tn/api/tesis/ranking`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!rankingResponse.ok) {
          throw new Error(`Error en la solicitud: ${rankingResponse.statusText}`);
        }

        const rankingResult = await rankingResponse.json();

        if (Array.isArray(rankingResult.data)) {
          const sortedTesis = rankingResult.data.sort((a: Tesis, b: Tesis) => Number(b.puntaje) - Number(a.puntaje));

          const tesisConPosicion = sortedTesis.map((tesis: Tesis, index: number) => {
            const puntajeNumber = Number(tesis.puntaje);
            return {
              ...tesis,
              posicion: (index + 1).toString(),
              puntaje: puntajeNumber % 1 === 0 ? puntajeNumber.toString() : puntajeNumber.toFixed(2),
            }
          });

          setTesis(tesisConPosicion);
        } else {
          console.error("Error: la respuesta no es un array.");
        }
      } catch (error) {
        console.error('Error fetching tesis:', error);
        // showAlert('Error al cargar el ranking de tesis', 'error');
      } finally {
        setLoadingTesis(false);
      }
    };

    fetchTesisRanking();
  }, []);

  useEffect(() => {
    const fetchRanking = async () => {
      const token = sessionStorage.getItem('token');

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/i/api/idea/registrada/ranking`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Error en la solicitud: ${response.statusText}`);
        }

        const result: ApiResponse<IdeaRanking[]> = await response.json();

        if (!result.success) {
          throw new Error(result.message)
        }

        const sortedIdeas = (result.data || []).sort((a, b) => Number(b.puntaje) - Number(a.puntaje));
        sortedIdeas.forEach((idea, index) => {
          idea.posicion = String(index + 1);
        });

        setIdeas(result.data || []);
      } catch (error: any) {
        console.error('Error fetching ideas:', error);
      } finally {
        setLoadingIdeas(false);
      }
    };

    fetchRanking();
  }, []);

  const paginatedItems = (items: any[], activePage: number) => {
    const startIndex = (activePage - 1) * ITEMS_PER_PAGE;
    return items.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  };

  const handleSelectOption = (option: { label: string; value: string }) => {
    console.log(option.value)
    setSelectedOption(option);
    setClearSearch(true);
    setSearchTerm('');
  };

  const handleClearComplete = () => {
    setClearSearch(false);
  };

  const handleSearch = (term: string) => {
    if (!selectedOption) {
      setHasErrorOption(true)
      return;
    }
    setHasErrorOption(false)
    setSearchTerm(term);
  };

  const filteredTesis = searchTerm && selectedOption
    ? tesis.filter((tesisItem) => {
      const valueToSearch = tesisItem[selectedOption.value as keyof Tesis];
      if (!valueToSearch) return false;
      const term = escapeRegExp(searchTerm.toLowerCase());
      const regex = new RegExp(`\\b${term}`);
      return regex.test(valueToSearch.toString().toLowerCase());
    })
    : tesis;

  const filteredIdeas = searchTerm && selectedOption
    ? ideas.filter((ideasItem) => {
      const valueToSearch = ideasItem[selectedOption.value as keyof IdeaRanking];
      if (!valueToSearch) return false;
      const term = escapeRegExp(searchTerm.toLowerCase());
      const regex = new RegExp(`\\b${term}`);
      return regex.test(valueToSearch.toString().toLowerCase());
    })
    : ideas;

  const handleSubmit = () => {
    if (!selectedId || !puntaje || Number(puntaje) < 0 || Number(puntaje) > 20) return;

    const url = activeTab === "tesis"
      ? `${import.meta.env.VITE_API_URL}/tn/api/tesis/palabra`
      : `${import.meta.env.VITE_API_URL}/ideas/palabras?id=${selectedId}&puntaje=${puntaje}`;

    const formData = new FormData();
    formData.append('id', selectedId);
    formData.append('puntaje', puntaje);

    console.log(selectedId, puntaje, url)
    handleScore(url, formData);
  };

  const handleScore = (url: string, body: FormData | null) => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      toast.error('No se encontró el token de autenticación.');
      return;
    }

    // Promesa creada
    const scorePromise = fetch(url, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: body,
    }).then(async (response) => {
      if (!response.ok) {
        let errorMsg = 'Error al calificar';
        try {
          const data = await response.json();
          errorMsg = data.message || errorMsg;
        } catch (parseError) {
          // Si falla el parseo, se mantiene el mensaje por defecto
        }
        throw new Error(errorMsg);
      }
      return response;
    });

    // Usar promesa con Toast
    toast.promise(
      scorePromise,
      {
        loading: 'Calificando tesis...',
        success: 'Calificación exitosa!',
        error: (err: Error) => err.message || 'Ocurrió un error al realizar la solicitud.',
      },
    ).finally(() => {
      closeModal();
    });
  };

  const openModal = (id: string) => {
    setSelectedId(id);
    const dialog = document.getElementById("modal-ranking") as HTMLDialogElement;
    dialog.showModal();
  };

  const closeModal = () => {
    setPuntaje('');
    setSelectedId(null);
    const dialog = document.getElementById("modal-ranking") as HTMLDialogElement;
    dialog.close();
  };

  const handleCardClick = (tipo: string, codigo: string) => {
    navigate(`../${tipo}/${codigo}`);
  };

  return (
    <div className="flex flex-col justify-start items-center w-full bg-white rounded-2xl p-4 md:p-8 space-y-4 md:space-y-8">
      <div className="flex flex-col space-y-8 justify-start items-center w-full">
        <h2 className='text-2xl md:text-3xl font-bold text-black items-start'>Ranking</h2>
        <div className="flex flex-col w-full">
          <div className="flex flex-col w-full md:flex-row gap-4">
            <OptionsList options={options} placeholder="Busqueda por..." extraClasses="w-full md:max-w-xs"
              error={hasErrorOption}
              onChange={(option: { label: string; value: string; }) => {
                handleSelectOption(option);
                setHasErrorOption(false);
              }} value={null} />
            <Search onSearch={handleSearch} clearSearch={clearSearch} onClearComplete={handleClearComplete} extraClasses="col-span-2"></Search>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">

          {searchTerm === '' && (
            <>
              {/* Tabs list */}
              <div className="flex justify-center gap-4">
                <button
                  className={`my-tab tab-lifted w-full md:w-32 ${activeTab === "tesis" ? "my-tab-active" : ""}`}
                  onClick={() => setActiveTab("tesis")}
                >
                  Tesis
                </button>
                <button
                  className={`my-tab tab-lifted w-full md:w-32 ${activeTab === "ideas" ? "my-tab-active" : ""}`}
                  onClick={() => setActiveTab("ideas")}
                >
                  Ideas
                </button>
              </div>

              {/* Tabs content */}
              <div className="mt-4">
                {activeTab === "tesis" && (
                  <div>
                    {loadingTesis ? <Loader /> : (
                      <div className="flex flex-col space-y-6">
                        {paginatedItems(tesis, activePageTesis).map((tesisItem) => (
                          <CardRanking
                            key={tesisItem.id}
                            codigo={tesisItem.codigo}
                            titulo={tesisItem.titulo}
                            posicion={tesisItem.posicion}
                            categoria={tesisItem.categoria}
                            subcategoria={tesisItem.subCategoria.join(', ')}
                            estado={tesisItem.estado}
                            tipo="tesis"
                            nota_sistema={tesisItem.puntaje}
                            onCalificar={() => openModal(tesisItem.id)}
                            onClick={() => handleCardClick("tesis", tesisItem.codigo)}
                          />
                        ))}
                        <Pagination activePage={activePageTesis} setActivePage={setActivePageTesis} totalItems={tesis.length} />
                      </div>
                    )}
                  </div>
                )}
                {activeTab === "ideas" && (
                  <div>
                    {loadingIdeas ? <Loader /> : (
                      <div className="flex flex-col space-y-6">
                        {paginatedItems(ideas, activePageIdeas).map((ideasItem) => (
                          <CardRanking
                            key={ideasItem._id}
                            codigo={ideasItem.codigo}
                            titulo={ideasItem.nombre}
                            posicion={ideasItem.posicion}
                            categoria={ideasItem.categorias.join(', ')}
                            subcategoria={ideasItem.subcategorias.join(', ')}
                            estado={ideasItem.estado}
                            tipo="ideas"
                            nota_sistema={ideasItem.puntaje}
                            onCalificar={() => openModal(ideasItem._id)}
                            onClick={() => handleCardClick("ideas", ideasItem.codigo)}
                          />
                        ))}
                        <Pagination activePage={activePageIdeas} setActivePage={setActivePageIdeas} totalItems={ideas.length} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
          {searchTerm !== '' && activeTab && activeTab === 'ideas' && (
            <>
              <h2 className='text-2xl font-bold text-black mt-10 mb-5 items-start'>Resultados de Búsqueda en Ideas</h2>
              <div className="flex flex-col space-y-6">
                {filteredIdeas.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">
                    <p className="mt-2">No se encontraron coincidencias.</p>
                  </div>
                ) : (
                  filteredIdeas.map((ideasItem) => (
                    <CardRanking
                      key={ideasItem._id}
                      codigo={ideasItem.codigo}
                      titulo={ideasItem.nombre}
                      posicion={ideasItem.posicion || ''}
                      categoria={ideasItem.categorias.join(', ')}
                      subcategoria={ideasItem.subcategorias.join(', ')}
                      estado={ideasItem.estado}
                      tipo="ideas"
                      nota_sistema={ideasItem.puntaje}
                      onCalificar={() => openModal(ideasItem._id)}
                      onClick={() => handleCardClick("ideas", ideasItem.codigo)}
                    />
                  ))
                )}
              </div>
            </>
          )}
          {searchTerm !== '' && activeTab && activeTab === 'tesis' && (
            <>
              <h2 className='text-2xl font-bold text-black mt-10 mb-5 items-start'>Resultados de Búsqueda en Tesis</h2>
              <div className="flex flex-col space-y-6">
                {filteredTesis.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">
                    <p className="mt-2">No se encontraron coincidencias.</p>
                  </div>
                ) : (
                  filteredTesis.map((tesisItem) => (
                    <CardRanking
                      key={tesisItem.id}
                      codigo={tesisItem.codigo}
                      titulo={tesisItem.titulo}
                      posicion={""}
                      categoria={tesisItem.categoria}
                      subcategoria={tesisItem.subCategoria.join(', ')}
                      estado={tesisItem.estado}
                      tipo="tesis"
                      nota_sistema={tesisItem.puntaje}
                      onCalificar={() => openModal(tesisItem.id)}
                      onClick={() => handleCardClick("tesis", tesisItem.codigo)}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Dialog de Calificacion */}
      <dialog id="modal-ranking" className="modal">
        <div className="modal-box bg-white">
          <form method="dialog" className="flex flex-col rounded-lg">
            <h3 className='font-bold text-xl text-black'>Realizar calificación</h3>
            <p className="py-4">Después de haber leído la {activeTab === "tesis" ? "TESIS" : "IDEA"} de manera objetiva, ¿qué calificación le otorgaría?</p>
            <div className='flex justify-center items-center gap-4'>
              <label htmlFor="puntaje">Puntaje (0 - 20):</label>
              <Input id="puntaje" name="puntaje" type="number" min={0} max={20} value={puntaje} onChange={(e) => setPuntaje(e.target.value)} />
            </div>
            <div className="modal-action">
              <button className="btn" onClick={closeModal}>Cancelar</button>
              <button type="submit" className="btn my-btn-primary w-24" disabled={!puntaje} onClick={handleSubmit}>Puntuar</button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button className='btn-backdrop' onClick={closeModal}>✕</button>
        </form>
      </dialog>
    </div>
  );
};

export default Ranking;
