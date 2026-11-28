import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, CircleAlert, ClipboardCheck, Eye, EyeOff, LoaderCircle, Lock, ShieldCheck, User } from 'lucide-react';
import { Logo } from '../components/layout/Logo';
import { destinoTrasLogin } from '../components/layout/navegacion';
import { useAuth } from '../hooks/useAuth';

const USUARIOS_DEMO = [
  { rol: 'Administrador', username: 'admin', password: 'Admin#2026' },
  { rol: 'Docente', username: 'D10234', password: '41237856' },
  { rol: 'Estudiante', username: '20231045', password: '72345618' },
];

const ESTADO_INICIAL = { username: '', password: '' };

function validarCredenciales({ username, password }) {
  const errores = {};
  if (!username.trim()) errores.username = 'Ingrese su usuario';
  if (!password) errores.password = 'Ingrese su contraseña';
  return errores;
}

export function LoginPage() {
  const { usuario, iniciarSesion, avisoSesion, limpiarAviso } = useAuth();
  const navigate = useNavigate();
  const ubicacion = useLocation();
  const [valores, setValores] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [mostrarClave, setMostrarClave] = useState(false);

  if (usuario) {
    return <Navigate to={destinoTrasLogin(usuario.rol, ubicacion.state?.desde)} replace />;
  }

  const cambiar = (evento) => {
    const { name, value } = evento.target;
    setValores((actuales) => ({ ...actuales, [name]: value }));
    setErrores((actuales) => ({ ...actuales, [name]: undefined }));
    setErrorGeneral(null);
  };

  const usarDemo = (demo) => {
    setValores({ username: demo.username, password: demo.password });
    setErrores({});
    setErrorGeneral(null);
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    const encontrados = validarCredenciales(valores);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEnviando(true);
    setErrorGeneral(null);
    limpiarAviso();
    try {
      const datos = await iniciarSesion({ username: valores.username.trim(), password: valores.password });
      navigate(destinoTrasLogin(datos.rol, ubicacion.state?.desde), { replace: true });
    } catch (error) {
      setErrorGeneral(error.message);
      setValores((actuales) => ({ ...actuales, password: '' }));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="login">
      <section className="login__panel">
        <div className="login__marca">
          <Logo tamano={48} />
          <strong>SIGE-SM</strong>
        </div>

        <div className="login__mensaje">
          <h1>Sistema de Gestión Estudiantil</h1>
          <p>
            Plataforma de la Universidad Nacional Mayor de San Marcos para administrar estudiantes, docentes, cursos y
            calificaciones en un solo lugar.
          </p>
          <ul className="login__caracteristicas">
            <li>
              <ShieldCheck size={20} aria-hidden="true" /> Acceso seguro según el rol de cada usuario
            </li>
            <li>
              <BookOpen size={20} aria-hidden="true" /> Gestión de cursos y matrículas por periodo
            </li>
            <li>
              <ClipboardCheck size={20} aria-hidden="true" /> Registro y consulta de calificaciones
            </li>
          </ul>
        </div>

        <p className="login__pie">© 2026 SIGE-SM</p>
      </section>

      <section className="login__formulario">
        <div className="login__caja">
          <div>
            <h2>Iniciar sesión</h2>
          </div>
          <p>Ingrese con su código universitario o usuario asignado.</p>

          {avisoSesion && (
            <div className="alerta alerta--aviso" role="status">
              <CircleAlert size={18} aria-hidden="true" />
              {avisoSesion}
            </div>
          )}

          {errorGeneral && (
            <div className="alerta alerta--error" role="alert">
              <CircleAlert size={18} aria-hidden="true" />
              {errorGeneral}
            </div>
          )}

          <form className="login__campos" onSubmit={enviar} noValidate>
            <div className="campo">
              <label htmlFor="username">Usuario</label>
              <div className="con-icono">
                <User size={18} aria-hidden="true" />
                <input
                  id="username"
                  name="username"
                  className="control"
                  autoComplete="username"
                  placeholder="Ej. 20231045"
                  value={valores.username}
                  onChange={cambiar}
                  maxLength={30}
                  aria-invalid={errores.username ? 'true' : 'false'}
                  aria-describedby={errores.username ? 'error-username' : undefined}
                />
              </div>
              {errores.username && (
                <span id="error-username" className="campo__error">
                  {errores.username}
                </span>
              )}
            </div>

            <div className="campo">
              <label htmlFor="password">Contraseña</label>
              <div className="con-icono">
                <Lock size={18} aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type={mostrarClave ? 'text' : 'password'}
                  className="control"
                  autoComplete="current-password"
                  placeholder="Ingrese su contraseña"
                  value={valores.password}
                  onChange={cambiar}
                  maxLength={72}
                  aria-invalid={errores.password ? 'true' : 'false'}
                  aria-describedby={errores.password ? 'error-password' : undefined}
                />
                <button
                  type="button"
                  className="btn-icono con-icono__accion"
                  onClick={() => setMostrarClave((visible) => !visible)}
                  aria-label={mostrarClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {mostrarClave ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errores.password && (
                <span id="error-password" className="campo__error">
                  {errores.password}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn--primario btn--bloque" disabled={enviando}>
              {enviando && <LoaderCircle size={18} className="girando" aria-hidden="true" />}
              {enviando ? 'Verificando...' : 'Ingresar'}
            </button>
          </form>

          <div className="demo">
            <h3>Usuarios de demostración</h3>
            <div className="demo__lista">
              {USUARIOS_DEMO.map((demo) => (
                <button key={demo.username} type="button" className="demo__usuario" onClick={() => usarDemo(demo)}>
                  <strong>{demo.rol}</strong>
                  <span>
                    {demo.username} / {demo.password}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
