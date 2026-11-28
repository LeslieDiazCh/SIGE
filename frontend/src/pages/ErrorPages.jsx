import { Link, useLocation } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { RUTA_INICIAL_POR_ROL } from '../components/layout/navegacion';

export function AccesoDenegadoPage() {
  const { usuario } = useAuth();
  const { state } = useLocation();

  return (
    <div className="pagina-error">
      <div className="tarjeta pagina-error__contenido">
        <div className="stat__icono tono-rojo">
          <ShieldX size={32} aria-hidden="true" />
        </div>
        <span className="pagina-error__codigo">403</span>
        <h1>Acceso denegado</h1>
        <p>
          Su perfil de <strong>{usuario.rolDescripcion}</strong> no tiene permisos para acceder
          {state?.desde ? (
            <>
              {' '}
              a <span className="codigo">{state.desde}</span>
            </>
          ) : (
            ' a esta sección'
          )}
          . Si considera que se trata de un error, comuníquese con el administrador del sistema.
        </p>
        <Link to={RUTA_INICIAL_POR_ROL[usuario.rol]} className="btn btn--primario">
          Volver a mi inicio
        </Link>
      </div>
    </div>
  );
}

export function NoEncontradoPage() {
  return (
    <div className="pagina-error">
      <div className="tarjeta pagina-error__contenido">
        <span className="pagina-error__codigo">404</span>
        <h1>Página no encontrada</h1>
        <p>La dirección ingresada no existe o fue movida.</p>
        <Link to="/" className="btn btn--primario">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
