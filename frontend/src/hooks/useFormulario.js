import { useCallback, useMemo, useState } from 'react';

const FILTROS = {
  digitos: (valor) => valor.replace(/\D/g, ''),
  mayusculas: (valor) => valor.toUpperCase(),
  decimal: (valor) => valor.replace(',', '.').replace(/[^\d.]/g, ''),
};

export function useFormulario(valoresIniciales, validar) {
  const [valores, setValores] = useState(valoresIniciales);
  const [tocados, setTocados] = useState({});
  const [erroresServidor, setErroresServidor] = useState({});

  const erroresLocales = useMemo(() => validar(valores), [validar, valores]);

  const cambiar = useCallback((evento) => {
    const { name, value } = evento.target;
    const filtro = FILTROS[evento.target.dataset.filtro];
    setValores((actuales) => ({ ...actuales, [name]: filtro ? filtro(value) : value }));
    setErroresServidor((actuales) => {
      if (!actuales[name]) return actuales;
      const { [name]: _descartado, ...resto } = actuales;
      return resto;
    });
  }, []);

  const marcarTocado = useCallback((evento) => {
    const { name } = evento.target;
    setTocados((actuales) => (actuales[name] ? actuales : { ...actuales, [name]: true }));
  }, []);

  const errorDe = (campo) => erroresServidor[campo] ?? (tocados[campo] ? erroresLocales[campo] : undefined);

  const control = (nombre, extra = {}) => ({
    name: nombre,
    value: valores[nombre] ?? '',
    onChange: cambiar,
    onBlur: marcarTocado,
    className: 'control',
    ...extra,
  });

  const validarTodo = () => {
    setTocados(Object.fromEntries(Object.keys(valores).map((campo) => [campo, true])));
    return Object.keys(erroresLocales).length === 0;
  };

  return { valores, control, errorDe, validarTodo, setErroresServidor };
}
