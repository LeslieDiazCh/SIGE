import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export function Modal({ abierto, titulo, onCerrar, children, pequeno = false, bloqueado = false }) {
  const idTitulo = useId();
  const contenedor = useRef(null);
  const cerrarRef = useRef(onCerrar);
  const bloqueadoRef = useRef(bloqueado);

  useEffect(() => {
    cerrarRef.current = onCerrar;
    bloqueadoRef.current = bloqueado;
  });

  useEffect(() => {
    if (!abierto) return undefined;

    const focoPrevio = document.activeElement;
    const primerCampo = contenedor.current?.querySelector('input, select, textarea, button:not(.modal__cerrar)');
    primerCampo?.focus();

    const alPresionarTecla = (evento) => {
      if (evento.key === 'Escape' && !bloqueadoRef.current) cerrarRef.current();
    };
    document.addEventListener('keydown', alPresionarTecla);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', alPresionarTecla);
      document.body.style.overflow = '';
      focoPrevio?.focus?.();
    };
  }, [abierto]);

  if (!abierto) return null;

  return (
    <div
      className="modal-fondo"
      onMouseDown={(evento) => evento.target === evento.currentTarget && !bloqueado && onCerrar()}
    >
      <div
        ref={contenedor}
        className={`modal${pequeno ? ' modal--pequeno' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
      >
        <div className="modal__cabecera">
          <h2 id={idTitulo}>{titulo}</h2>
          <button type="button" className="btn-icono modal__cerrar" onClick={onCerrar} disabled={bloqueado} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        <div className="modal__cuerpo">{children}</div>
      </div>
    </div>
  );
}
