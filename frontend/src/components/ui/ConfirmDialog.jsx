import { LoaderCircle, TriangleAlert } from 'lucide-react';
import { Modal } from './Modal';

export function ConfirmDialog({ abierto, titulo, mensaje, textoConfirmar = 'Eliminar', procesando, onConfirmar, onCancelar }) {
  return (
    <Modal abierto={abierto} titulo={titulo} onCerrar={onCancelar} pequeno bloqueado={procesando}>
      <div className="confirmacion">
        <div className="confirmacion__icono tono-rojo">
          <TriangleAlert size={24} aria-hidden="true" />
        </div>
        <p>{mensaje}</p>
      </div>
      <div className="confirmacion__acciones">
        <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={procesando}>
          Cancelar
        </button>
        <button type="button" className="btn btn--peligro" onClick={onConfirmar} disabled={procesando}>
          {procesando && <LoaderCircle size={16} className="girando" aria-hidden="true" />}
          {procesando ? 'Procesando...' : textoConfirmar}
        </button>
      </div>
    </Modal>
  );
}
