import { useCallback, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { alPerderSesion } from '../services/http';
import { AuthContext } from './contextos';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [verificando, setVerificando] = useState(true);
  const [avisoSesion, setAvisoSesion] = useState(null);

  useEffect(() => {
    let vigente = true;
    authService
      .usuarioActual()
      .then((datos) => vigente && setUsuario(datos))
      .catch(() => vigente && setUsuario(null))
      .finally(() => vigente && setVerificando(false));
    return () => {
      vigente = false;
    };
  }, []);

  useEffect(() => {
    alPerderSesion((error) => {
      setUsuario(null);
      setAvisoSesion(
        error.code === 'SESION_EXPIRADA' ? error.message : 'Su sesión ya no es válida. Inicie sesión nuevamente.',
      );
    });
    return () => alPerderSesion(null);
  }, []);

  const iniciarSesion = useCallback(async (credenciales) => {
    const datos = await authService.iniciarSesion(credenciales);
    setAvisoSesion(null);
    setUsuario(datos);
    return datos;
  }, []);

  const cerrarSesion = useCallback(async () => {
    try {
      await authService.cerrarSesion();
    } finally {
      setAvisoSesion(null);
      setUsuario(null);
    }
  }, []);

  const limpiarAviso = useCallback(() => setAvisoSesion(null), []);

  const valor = useMemo(
    () => ({ usuario, verificando, avisoSesion, iniciarSesion, cerrarSesion, limpiarAviso }),
    [usuario, verificando, avisoSesion, iniciarSesion, cerrarSesion, limpiarAviso],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
