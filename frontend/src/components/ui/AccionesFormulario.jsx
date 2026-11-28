import { CircleAlert, LoaderCircle, Save } from 'lucide-react';

export function ErrorFormulario({ mensaje }) {
  if (!mensaje) return null;
  return (
    <div className="alerta alerta--error campo--completo" role="alert">
      <CircleAlert size={18} aria-hidden="true" />
      {mensaje}
    </div>
  );
}

export function AccionesFormulario({ enviando, textoGuardar, onCancelar }) {
  return (
    <div className="formulario__acciones">
      <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={enviando}>
        Cancelar
      </button>
      <button type="submit" className="btn btn--primario" disabled={enviando}>
        {enviando ? <LoaderCircle size={16} className="girando" aria-hidden="true" /> : <Save size={16} aria-hidden="true" />}
        {enviando ? 'Guardando...' : textoGuardar}
      </button>
    </div>
  );
}
