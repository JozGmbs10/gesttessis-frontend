import { formatDate } from "../../../utils/dateUtils";
import Card from "../../Atoms/card/card";
import Loader from "../../Atoms/Loader";
import Pagination from "../../Atoms/Pagination";

interface PublicacionesListProps {
  activeTab: "tesis" | "ideas";
  loadingTesis: boolean;
  loadingIdeas: boolean;
  tesis: any[];
  ideas: any[];
  searchTerm: string;
  paginatedItems: (items: any[], activePage: number) => any[];
  filteredTesis: any[];
  filteredIdeas: any[];
  activePageTesis: number;
  activePageIdeas: number;
  setActivePageTesis: (page: number) => void;
  setActivePageIdeas: (page: number) => void;
  onCardClick: (tipo: string, codigo: string) => void;
}

const PublicacionesList: React.FC<PublicacionesListProps> = ({
  activeTab,
  loadingTesis,
  loadingIdeas,
  tesis,
  ideas,
  searchTerm,
  paginatedItems,
  filteredTesis,
  filteredIdeas,
  activePageTesis,
  activePageIdeas,
  setActivePageTesis,
  setActivePageIdeas,
  onCardClick,
}) => {
  const items = activeTab === "tesis" ? tesis : ideas;
  const filteredItems = activeTab === "tesis" ? filteredTesis : filteredIdeas;
  const loading = activeTab === "tesis" ? loadingTesis : loadingIdeas;
  const activePage = activeTab === "tesis" ? activePageTesis : activePageIdeas;
  const setActivePage = activeTab === "tesis" ? setActivePageTesis : setActivePageIdeas;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Contenido principal según el activeTab */}
      {searchTerm === '' && (
        <>
          {loading ? <Loader /> : (
            <div className="flex flex-col space-y-6">
              {paginatedItems(items, activePage).map((item) => (
                <Card
                  key={item.id || item._id}
                  titulo={activeTab === "tesis" ? item.titulo : item.nombre}
                  autor={activeTab === "tesis" ? (item.autoresNombres?.join(', ') || item.codigoAutores.join(', ')) : item.codigos_autores.join(', ')}
                  asesor={activeTab === "tesis" ? item.profesores?.join(', ') : item.codigo_profesor}
                  estado={item.estado}
                  categoria={activeTab === "tesis" ? item.categoria : item.categorias.join(', ')}
                  subcategoria={activeTab === "tesis" ? item.subCategoria.join(', ') : item.subcategorias.join(', ')}
                  resumen={activeTab === "tesis" ? item.resumen : item.objetivo.slice(0, 250) + '...'}
                  fechaPublicacion={activeTab === "tesis" ? item.fechaPublicacion : formatDate(item.fechaRegistro)}
                  onClick={() => onCardClick(activeTab, activeTab === "tesis" ? item.codigo : item.codigo)}
                />
              ))}
              <Pagination
                activePage={activePage}
                setActivePage={setActivePage}
                totalItems={items.length}
              />
            </div>
          )}
        </>
      )}
      {/* Resultados filtrados según la busqueda */}
      {searchTerm !== '' && activeTab && (
        <>
          <h2 className='text-2xl font-bold text-black mt-10 mb-5'>Resultados de Búsqueda en {activeTab === "tesis" ? "Tesis" : "Ideas"}</h2>
          <div className="flex flex-col space-y-6">
            {filteredItems.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <p className="mt-2">No se encontraron coincidencias.</p>
              </div>
            ) : (
              <>
                {paginatedItems(filteredItems, activePage).map((item) => (
                  <Card
                    key={(item.id || item._id) + "_filtered"}
                    titulo={activeTab === "tesis" ? item.titulo : item.nombre}
                    autor={activeTab === "tesis" ? (item.autoresNombres?.join(', ') || item.codigoAutores.join(', ')) : item.codigos_autores.join(', ')}
                    asesor={activeTab === "tesis" ? item.profesores?.join(', ') : item.codigo_profesor}
                    estado={item.estado}
                    categoria={activeTab === "tesis" ? item.categoria : item.categorias.join(', ')}
                    subcategoria={activeTab === "tesis" ? item.subCategoria.join(', ') : item.subcategorias.join(', ')}
                    resumen={activeTab === "tesis" ? item.resumen : item.objetivo.slice(0, 250) + '...'}
                    fechaPublicacion={activeTab === "tesis" ? item.fechaPublicacion : formatDate(item.fechaRegistro)}
                    onClick={() => onCardClick(activeTab, activeTab === "tesis" ? item.codigo : item.codigo)}
                  />
                ))}
                < Pagination
                  activePage={activePage}
                  setActivePage={setActivePage}
                  totalItems={filteredItems.length}
                />
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PublicacionesList;
