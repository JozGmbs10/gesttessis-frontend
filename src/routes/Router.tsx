import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from '../app/Dashboard/dashboard';
import Preregistro from '../app/Preregistro/preregistro';
import Registro from '../components/Organism/register/register';
import ProtectedRoute from '../components/Atoms/ProtectedRoute';
import Login from '../pages/Login';
import RegistroExterno from '../pages/RegistroExterno';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/preregistro" element={<Preregistro />} />
        <Route path="/preregistro/institucional" element={<Registro />} />
        <Route path="/preregistro/externo" element={<RegistroExterno />} />

        {/* Rutas protegidas */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute allowedRoles={['Administrador', 'Profesor', 'Alumno', 'AgenteExterno', 'Intermediario']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
