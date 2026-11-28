import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function RutaProtegida({ roles }) {
  const { usuario, verificando } = useAuth();
  const ubicacion = useLocation();

  if (verificando) {
    return (
      <div className="cargando-pantalla" role="status">
        <LoaderCircle size={40} className="girando" aria-label="Verificando sesión" />
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />;
  }

  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to="/acceso-denegado" replace state={{ desde: ubicacion.pathname }} />;
  }

  return <Outlet />;
}
