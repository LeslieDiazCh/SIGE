import { CircleAlert, Inbox, LoaderCircle, RefreshCw } from 'lucide-react';

export function EstadoCargando({ mensaje = 'Cargando información...' }) {
  return (
    <div className="estado-panel" role="status">
      <LoaderCircle size={36} className="girando" aria-hidden="true" />
      <p>{mensaje}</p>
    </div>
  );
}

export function EstadoError({ mensaje, onReintentar }) {
  return (
    <div className="estado-panel estado-panel--error" role="alert">
      <CircleAlert size={40} aria-hidden="true" />
      <h3>No se pudo cargar la información</h3>
      <p>{mensaje}</p>
      {onReintentar && (
        <button type="button" className="btn btn--secundario" onClick={onReintentar}>
          <RefreshCw size={16} aria-hidden="true" />
          Reintentar
        </button>
      )}
    </div>
  );
}

export function EstadoVacio({ titulo, mensaje, icono: Icono = Inbox, children }) {
  return (
    <div className="estado-panel">
      <Icono size={44} aria-hidden="true" />
      <h3>{titulo}</h3>
      {mensaje && <p>{mensaje}</p>}
      {children}
    </div>
  );
}
