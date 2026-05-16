import UserHeader from '../../components/Atoms/userHeader/userHeader';
import UserMenu from '../../components/Atoms/userMenu/userMenu';
import Footer from '../../components/Atoms/Footer';
import './dashboard.css';
import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Ranking from './ranking/ranking';
import RegistrarTesis from './registrarTesis/registrarTesis';
import UsuariosAdmin from './usuariosAdmin/usuariosAdmin';
import CategoriaView from './categoria/categoriaView'
import ViewDocument from '../../components/Organism/viewDocument/viewDocument';
import NegociacionesEnEspera from './negociaciones/negociacionesEnEspera'
import MisNegociaciones from './negociaciones/misNegociaciones';
import PerfilUsuario from '../../components/Organism/usuariosAdmin/UserPerfil';
import Grupos from '../../pages/Grupos';
import RegistrarAsignatura from '../../pages/RegistrarAsignatura';
import VerAsignatura from '../../pages/VerAsignatura';
import { usePublicacionStore } from '../../store/publicacionStore';
import Publicaciones from '../../pages/Publicaciones';
import { useSearchStore } from '../../store/searchStore';
import IdeasPendientes from '../../pages/IdeasPendientes';
import SeguimientoIdea from '../../pages/SeguimientoIdea';
import RegistrarIdea from '../../pages/RegistrarIdea';
import VerNegociacionesExterno from '../../pages/VerNegociacionesExterno';
import VerNegociacionesIntermediario from '../../pages/VerNegociacionesIntermediario';
import { useUserStore } from '../../store/userStore';
import ProtectedRoute from '../../components/Atoms/ProtectedRoute';

function Dashboard() {
  const mainRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { scrollPosition, loadingTesis, loadingIdeas, setShouldPreserve, reset } = usePublicacionStore();
  const { resetSearchState } = useSearchStore();
  const [menuExpanded, setMenuExpanded] = useState(window.innerWidth >= 1024);
  const user = useUserStore((state) => state.user);

  // Efecto para restaurar el scroll después de que se renderice el contenido
  useLayoutEffect(() => {

    setTimeout(() => {
      if (mainRef.current) {
        console.log("Restaurando scroll en Layout:", scrollPosition);
        mainRef.current.scrollTo(0, scrollPosition);
      }
    }, 100);
  }, [loadingTesis, loadingIdeas]);

  useEffect(() => {
    const handleResize = () => {
      setMenuExpanded(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!usePublicacionStore.getState().shouldPreserve) {
      reset();
      resetSearchState();
      if (mainRef.current) {
        mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    } else if (!location.pathname.startsWith("/dashboard/visualizacion")) {
      setShouldPreserve(false);
    }
  }, [location.pathname]);

  const handleMenuToggle = () => {
    setMenuExpanded(!menuExpanded);
  };


  const profileImageUrl = user?.id
    ? `https://gescretival-backend-usuarios-service.onrender.com/auth/image/${user.id}`
    : null;


  const displayName = user?.nombre || user?.nombreUsuario || 'Usuario';

  return (
    <div className="app-container min-h-screen h-screen bg-gray-100 flex">
      <UserHeader onMenuToggle={handleMenuToggle} />

      {menuExpanded && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMenuExpanded(false)}
        />
      )}

      <aside
        className={
          `fixed top-16 left-0 h-[calc(100vh-4rem)]
					w-[280px] lg:w-64
					z-40 lg:z-20
					transition-transform duration-300 ease-in-out
					${menuExpanded ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`
        }
      >
        <UserMenu
          userType={user?.userType || 0}
          role={user?.role || 'Alumno'}
          name={displayName.toUpperCase()}
          onMenuClick={() => { }}
          isExpanded={menuExpanded}
          onClose={() => setMenuExpanded(false)}

          profileImage={profileImageUrl}
        />
      </aside>

      <main
        ref={mainRef}
        className={
          `main-content 
					${menuExpanded ? 'lg:pl-64' : ''} 
					flex-1 overflow-y-auto
					transition-all duration-300
					relative w-screen`
        }
      >
        <div className="p-4 flex flex-col flex-1 w-full md:p-8">
          <Routes>
            <Route path="/publicaciones" element={<Publicaciones mainContainerRef={mainRef} />} />
            <Route path="/registrotesis" element={<RegistrarTesis />} />
            <Route path="/registrar-idea" element={<RegistrarIdea />} />
            <Route path="/ideas-pendientes" element={<IdeasPendientes />} />
            <Route path="/ranking" element={<Ranking />} />
            <Route path="/usuariosAdmin" element={<UsuariosAdmin />} />
            <Route path="/registrar-asignatura" element={<RegistrarAsignatura />} />
            <Route path="/asignaturas" element={<VerAsignatura />} />
            <Route path="/rank" element={<Ranking />} />
            <Route path="/categorias" element={<CategoriaView />} />
            <Route path="/grupos" element={<Grupos />} />
            <Route path="/visualizacion/:tipo/:codigo" element={<ViewDocument />} />
            <Route path="/negociaciones-externo" element={<VerNegociacionesExterno />} />
            <Route path="/negociaciones-intermediario" element={<VerNegociacionesIntermediario />} />
            <Route path="/negociacionesEnEspera" element={<NegociacionesEnEspera />} />
            <Route path="/misNegociaciones" element={<MisNegociaciones />} />
            <Route path="/perfil" element={<PerfilUsuario />} />
            <Route path="/seguimiento-idea" element={
              <ProtectedRoute allowedRoles={['Alumno']}>
                <SeguimientoIdea />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
        <Footer />
      </main>
    </div>
  );
}
export default Dashboard;
