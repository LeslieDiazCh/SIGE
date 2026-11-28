import { useState } from 'react';

export function useEnvioFormulario({ validarTodo, setErroresServidor }) {
  const [enviando, setEnviando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState(null);

  const enviar = (accion) => async (evento) => {
    evento.preventDefault();
    if (!validarTodo()) {
      setErrorGeneral('Revise los campos marcados antes de continuar.');
      return;
    }
    setEnviando(true);
    setErrorGeneral(null);
    try {
      await accion();
    } catch (error) {
      setErroresServidor(error.fieldErrors ?? {});
      setErrorGeneral(error.message);
    } finally {
      setEnviando(false);
    }
  };

  return { enviando, errorGeneral, enviar };
}
