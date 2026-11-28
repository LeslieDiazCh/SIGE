import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

const CONSULTA_MOVIL = '(max-width: 992px)';

export function AppLayout() {
  const { usuario, cerrarSesion } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [colapsada, setColapsada] = useState(false);
  const [movilAbierta, setMovilAbierta] = useState(false);

  const alternarMenu = () => {
    if (window.matchMedia(CONSULTA_MOVIL).matches) {
      setMovilAbierta((abierta) => !abierta);
    } else {
      setColapsada((actual) => !actual);
    }
  };

  const salir = async () => {
    try {
      await cerrarSesion();
      toast.exito('Sesión cerrada correctamente.');
    } catch {
      toast.info('La sesión se cerró en este navegador.');
    }
    navigate('/login', { replace: true });
  };

  const clases = ['app', colapsada && 'app--colapsada', movilAbierta && 'app--movil-abierta'].filter(Boolean).join(' ');

  return (
    <div className={clases}>
      <Sidebar rol={usuario.rol} onNavegar={() => setMovilAbierta(false)} onCerrarSesion={salir} />
      <div className="sidebar-fondo" onClick={() => setMovilAbierta(false)} aria-hidden="true" />

      <div className="principal">
        <Topbar usuario={usuario} onAlternarMenu={alternarMenu} onCerrarSesion={salir} />
        <main className="contenido">
          <Outlet />
        </main>
        <footer className="pie-pagina">© 2026 SIGE-SM · Sistema de Gestión Estudiantil</footer>
      </div>
    </div>
  );
}
