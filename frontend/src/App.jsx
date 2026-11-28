import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { RutaProtegida } from './components/layout/RutaProtegida';
import { RUTA_INICIAL_POR_ROL } from './components/layout/navegacion';
import { useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { EstudiantesPage } from './pages/EstudiantesPage';
import { DocentesPage } from './pages/DocentesPage';
import { CursosPage } from './pages/CursosPage';
import { CursoDetallePage } from './pages/CursoDetallePage';
import { MisCursosPage } from './pages/MisCursosPage';
import { CalificacionesCursoPage } from './pages/CalificacionesCursoPage';
import { MisCalificacionesPage } from './pages/MisCalificacionesPage';
import { AccesoDenegadoPage, NoEncontradoPage } from './pages/ErrorPages';

function InicioSegunRol() {
  const { usuario } = useAuth();
  return <Navigate to={RUTA_INICIAL_POR_ROL[usuario.rol]} replace />;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<RutaProtegida />}>
        <Route element={<AppLayout />}>
          <Route index element={<InicioSegunRol />} />

          <Route element={<RutaProtegida roles={['ADMIN']} />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="estudiantes" element={<EstudiantesPage />} />
            <Route path="docentes" element={<DocentesPage />} />
            <Route path="cursos" element={<CursosPage />} />
            <Route path="cursos/:id" element={<CursoDetallePage />} />
          </Route>

          <Route element={<RutaProtegida roles={['DOCENTE']} />}>
            <Route path="mis-cursos" element={<MisCursosPage />} />
            <Route path="mis-cursos/:id" element={<CalificacionesCursoPage />} />
          </Route>

          <Route element={<RutaProtegida roles={['ESTUDIANTE']} />}>
            <Route path="mis-calificaciones" element={<MisCalificacionesPage />} />
          </Route>

          <Route path="acceso-denegado" element={<AccesoDenegadoPage />} />
          <Route path="*" element={<NoEncontradoPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
