import { useCallback, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LoaderCircle, Trash2, UserPlus, Users } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta } from '../components/ui/Tarjeta';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { Persona } from '../components/ui/Persona';
import { TablaNotas } from '../components/cursos/TablaNotas';
import { Progreso } from '../components/cursos/Progreso';
import { useSolicitud } from '../hooks/useSolicitud';
import { useToast } from '../hooks/useToast';
import { cursoService } from '../services/cursoService';
import { estudianteService } from '../services/estudianteService';
import { matriculaService } from '../services/matriculaService';

export function CursoDetallePage() {
  const { id } = useParams();
  const toast = useToast();

  const cargar = useCallback(
    () =>
      Promise.all([cursoService.obtener(id), cursoService.listarMatriculas(id), estudianteService.listarActivos()]).then(
        ([curso, matriculas, activos]) => ({ curso, matriculas, activos }),
      ),
    [id],
  );
  const { datos, setDatos, cargando, error, recargar } = useSolicitud(cargar);

  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState('');
  const [matriculando, setMatriculando] = useState(false);
  const [porRetirar, setPorRetirar] = useState(null);
  const [retirando, setRetirando] = useState(false);

  const disponibles = useMemo(() => {
    if (!datos) return [];
    const matriculados = new Set(datos.matriculas.map((matricula) => matricula.estudianteId));
    return datos.activos.filter((estudiante) => !matriculados.has(estudiante.id));
  }, [datos]);

  if (cargando) return <EstadoCargando mensaje="Cargando curso..." />;
  if (error) return <EstadoError mensaje={error} onReintentar={recargar} />;

  const { curso, matriculas } = datos;
  const sinVacantes = matriculas.length >= curso.vacantes;

  const matricular = async (evento) => {
    evento.preventDefault();
    if (!estudianteSeleccionado) {
      toast.error('Seleccione un estudiante para matricular.');
      return;
    }
    setMatriculando(true);
    try {
      const nueva = await cursoService.matricular(curso.id, Number(estudianteSeleccionado));
      setDatos((actual) => ({ ...actual, matriculas: [...actual.matriculas, nueva] }));
      setEstudianteSeleccionado('');
      toast.exito(`${nueva.estudianteNombre} fue matriculado en ${curso.nombre}.`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setMatriculando(false);
    }
  };

  const retirar = async () => {
    setRetirando(true);
    try {
      await matriculaService.retirar(porRetirar.id);
      setDatos((actual) => ({ ...actual, matriculas: actual.matriculas.filter((matricula) => matricula.id !== porRetirar.id) }));
      toast.exito(`Se retiró la matrícula de ${porRetirar.estudianteNombre}.`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRetirando(false);
      setPorRetirar(null);
    }
  };

  return (
    <>
      <Encabezado titulo={curso.nombre} migas={[{ texto: 'Cursos', ruta: '/cursos' }, { texto: curso.codigo }]} />

      <Tarjeta className="bloque">
          <div className="resumen-curso">
            <div>
              <span>Código</span>
              <strong className="codigo">{curso.codigo}</strong>
            </div>
            <div>
              <span>Periodo</span>
              <strong>{curso.periodo}</strong>
            </div>
            <div>
              <span>Créditos</span>
              <strong>{curso.creditos}</strong>
            </div>
            <div>
              <span>Ciclo</span>
              <strong>{curso.ciclo}</strong>
            </div>
            <div>
              <span>Docente</span>
              <strong>{curso.docenteNombre ?? 'Sin asignar'}</strong>
            </div>
            <div>
              <span>Vacantes ocupadas</span>
              <Progreso actual={matriculas.length} total={curso.vacantes} />
            </div>
          </div>
      </Tarjeta>

      <Tarjeta titulo="Matricular estudiante" className="bloque">
        <form className="matricular" onSubmit={matricular}>
          <label htmlFor="estudiante-matricula" className="sr-only">
            Estudiante a matricular
          </label>
          <select
            id="estudiante-matricula"
            className="control"
            value={estudianteSeleccionado}
            onChange={(evento) => setEstudianteSeleccionado(evento.target.value)}
            disabled={sinVacantes || disponibles.length === 0}
          >
            <option value="">
              {sinVacantes
                ? 'El curso no tiene vacantes disponibles'
                : disponibles.length === 0
                  ? 'No hay estudiantes activos disponibles'
                  : 'Seleccione un estudiante activo'}
            </option>
            {disponibles.map((estudiante) => (
              <option key={estudiante.id} value={estudiante.id}>
                {estudiante.apellidoPaterno} {estudiante.apellidoMaterno}, {estudiante.nombres} ({estudiante.codigo})
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn--primario" disabled={matriculando || !estudianteSeleccionado}>
            {matriculando ? <LoaderCircle size={16} className="girando" aria-hidden="true" /> : <UserPlus size={16} aria-hidden="true" />}
            Matricular
          </button>
        </form>
      </Tarjeta>

      <Tarjeta titulo={`Estudiantes matriculados (${matriculas.length})`} sinRelleno>
        {matriculas.length === 0 ? (
          <EstadoVacio titulo="Aún no hay estudiantes matriculados" icono={Users} />
        ) : (
          <TablaNotas
            matriculas={matriculas}
            columnaPrincipal={{
              titulo: 'Estudiante',
              render: (matricula) => <Persona nombre={matricula.estudianteNombre} detalle={matricula.estudianteCodigo} />,
            }}
            renderAcciones={(matricula) => (
              <div className="tabla__acciones">
                <button
                  type="button"
                  className="btn-icono btn-icono--eliminar"
                  onClick={() => setPorRetirar(matricula)}
                  aria-label={`Retirar a ${matricula.estudianteNombre}`}
                  title="Retirar matrícula"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            )}
          />
        )}
      </Tarjeta>

      <ConfirmDialog
        abierto={Boolean(porRetirar)}
        titulo="Retirar matrícula"
        mensaje={porRetirar && `¿Desea retirar a ${porRetirar.estudianteNombre} del curso? Se perderán sus calificaciones registradas.`}
        textoConfirmar="Retirar"
        procesando={retirando}
        onConfirmar={retirar}
        onCancelar={() => setPorRetirar(null)}
      />
    </>
  );
}
