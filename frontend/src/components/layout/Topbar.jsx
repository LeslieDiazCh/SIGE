import { CalendarDays, LogOut, Menu } from 'lucide-react';
import { iniciales } from '../../utils/formato';
import { PERIODO_ACADEMICO } from './navegacion';

export function Topbar({ usuario, onAlternarMenu, onCerrarSesion }) {
  return (
    <header className="topbar">
      <button type="button" className="topbar__menu" onClick={onAlternarMenu} aria-label="Mostrar u ocultar menú">
        <Menu size={22} />
      </button>

      <h1 className="topbar__titulo">
        <strong>Bienvenido a SIGE-SM</strong> <span>Sistema de Gestión Estudiantil</span>
      </h1>

      <div className="topbar__derecha">
        <span className="topbar__periodo">
          <CalendarDays size={16} aria-hidden="true" />
          Periodo {PERIODO_ACADEMICO}
        </span>

        <div className="usuario">
          <span className="usuario__avatar" aria-hidden="true">
            {iniciales(usuario.nombre)}
          </span>
          <div className="usuario__datos">
            <strong>{usuario.nombre}</strong>
            <span>{usuario.rolDescripcion}</span>
          </div>
        </div>

        <button type="button" className="btn-icono" onClick={onCerrarSesion} aria-label="Cerrar sesión" title="Cerrar sesión">
          <LogOut size={19} />
        </button>
      </div>
    </header>
  );
}
