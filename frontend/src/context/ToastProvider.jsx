import { useCallback, useMemo, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { ToastContext } from './contextos';

const DURACION_MS = 4500;

const ICONOS = {
  exito: CircleCheck,
  error: CircleAlert,
  info: Info,
};

export function ToastProvider({ children }) {
  const [avisos, setAvisos] = useState([]);
  const siguienteId = useRef(1);

  const cerrar = useCallback((id) => {
    setAvisos((actuales) => actuales.filter((aviso) => aviso.id !== id));
  }, []);

  const mostrar = useCallback(
    (tipo, mensaje) => {
      const id = siguienteId.current++;
      setAvisos((actuales) => [...actuales, { id, tipo, mensaje }]);
      setTimeout(() => cerrar(id), DURACION_MS);
    },
    [cerrar],
  );

  const valor = useMemo(
    () => ({
      exito: (mensaje) => mostrar('exito', mensaje),
      error: (mensaje) => mostrar('error', mensaje),
      info: (mensaje) => mostrar('info', mensaje),
    }),
    [mostrar],
  );

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <div className="toasts" aria-live="polite">
        {avisos.map((aviso) => {
          const Icono = ICONOS[aviso.tipo];
          return (
            <div key={aviso.id} className={`toast toast--${aviso.tipo}`} role={aviso.tipo === 'error' ? 'alert' : 'status'}>
              <Icono size={20} aria-hidden="true" />
              <p>{aviso.mensaje}</p>
              <button type="button" className="toast__cerrar" onClick={() => cerrar(aviso.id)} aria-label="Cerrar notificación">
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
