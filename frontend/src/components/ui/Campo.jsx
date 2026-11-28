import { cloneElement, isValidElement, useId } from 'react';

export function Campo({ etiqueta, error, ayuda, requerido = false, completo = false, children }) {
  const id = useId();
  const idMensaje = `${id}-mensaje`;
  const mensaje = error || ayuda;

  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        'aria-invalid': error ? 'true' : 'false',
        'aria-describedby': mensaje ? idMensaje : undefined,
        'aria-required': requerido || undefined,
      })
    : children;

  return (
    <div className={`campo${completo ? ' campo--completo' : ''}`}>
      <label htmlFor={id}>
        {etiqueta}
        {requerido && (
          <span className="campo__requerido" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {control}
      {error ? (
        <span id={idMensaje} className="campo__error" role="alert">
          {error}
        </span>
      ) : (
        ayuda && (
          <span id={idMensaje} className="campo__ayuda">
            {ayuda}
          </span>
        )
      )}
    </div>
  );
}
