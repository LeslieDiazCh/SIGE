import { NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Logo } from './Logo';
import { NAVEGACION_POR_ROL } from './navegacion';

export function Sidebar({ rol, onNavegar, onCerrarSesion }) {
  const enlaces = NAVEGACION_POR_ROL[rol] ?? [];

  return (
    <aside className="sidebar" aria-label="Menú principal">
      <div className="sidebar__marca">
        <Logo />
        <div className="sidebar__nombre">
          <strong>SIGE-SM</strong>
          <span>Gestión Estudiantil</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        <p className="sidebar__seccion">Navegación</p>
        {enlaces.map(({ ruta, texto, icono: Icono }) => (
          <NavLink
            key={ruta}
            to={ruta}
            className={({ isActive }) => `sidebar__enlace${isActive ? ' activo' : ''}`}
            onClick={onNavegar}
          >
            <Icono size={19} aria-hidden="true" />
            {texto}
          </NavLink>
        ))}

        <p className="sidebar__seccion">Cuenta</p>
        <button type="button" className="sidebar__enlace sidebar__enlace--boton" onClick={onCerrarSesion}>
          <LogOut size={19} aria-hidden="true" />
          Cerrar sesión
        </button>
      </nav>

      <div className="sidebar__pie">Universidad Nacional Mayor de San Marcos</div>
    </aside>
  );
}
