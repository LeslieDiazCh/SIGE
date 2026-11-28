import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookPlus, ListChecks, Pencil, Plus, Trash2 } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta } from '../components/ui/Tarjeta';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { Insignia } from '../components/ui/Insignia';
import { CursoForm } from '../components/cursos/CursoForm';
import { Progreso } from '../components/cursos/Progreso';
import { useColeccion } from '../hooks/useColeccion';
import { useSolicitud } from '../hooks/useSolicitud';
import { useToast } from '../hooks/useToast';
import { cursoService } from '../services/cursoService';
import { docenteService } from '../services/docenteService';
import { catalogoService } from '../services/catalogoService';

export function CursosPage() {
  const cursos = useColeccion(cursoService.listar);
  const cargarDependencias = useCallback(
    () => Promise.all([catalogoService.obtener(), docenteService.listar()]).then(([catalogos, docentes]) => ({ catalogos, docentes })),
    [],
  );
  const dependencias = useSolicitud(cargarDependencias);
  const toast = useToast();

  const [formulario, setFormulario] = useState({ abierto: false, curso: null });
  const [porEliminar, setPorEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  const cerrarFormulario = () => setFormulario({ abierto: false, curso: null });

  const guardar = async (datos) => {
    if (formulario.curso) {
      const actualizado = await cursoService.actualizar(formulario.curso.id, datos);
      cursos.actualizar(actualizado);
      toast.exito(`El curso ${actualizado.nombre} se actualizó correctamente.`);
    } else {
      const creado = await cursoService.crear(datos);
      cursos.agregar(creado);
      toast.exito(`El curso ${creado.nombre} fue registrado correctamente.`);
    }
    cerrarFormulario();
  };

  const confirmarEliminacion = async () => {
    setEliminando(true);
    try {
      await cursoService.eliminar(porEliminar.id);
      cursos.eliminar(porEliminar.id);
      toast.exito(`El curso ${porEliminar.nombre} fue eliminado.`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setEliminando(false);
      setPorEliminar(null);
    }
  };

  return (
    <>
      <Encabezado titulo="Cursos y matrículas" migas={[{ texto: 'Cursos' }]}>
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => setFormulario({ abierto: true, curso: null })}
          disabled={!dependencias.datos}
        >
          <Plus size={18} aria-hidden="true" />
          Nuevo curso
        </button>
      </Encabezado>

      <Tarjeta titulo="Cursos programados" sinRelleno>
        {cursos.cargando ? (
          <EstadoCargando mensaje="Cargando cursos..." />
        ) : cursos.error ? (
          <EstadoError mensaje={cursos.error} onReintentar={cursos.recargar} />
        ) : cursos.elementos.length === 0 ? (
          <EstadoVacio titulo="Aún no hay cursos registrados" icono={BookPlus} />
        ) : (
          <div className="tabla-contenedor">
            <table className="tabla">
              <thead>
                <tr>
                  <th scope="col">Curso</th>
                  <th scope="col">Periodo</th>
                  <th scope="col" className="centro">
                    Créditos
                  </th>
                  <th scope="col">Docente</th>
                  <th scope="col">Matriculados</th>
                  <th scope="col">
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {cursos.elementos.map((curso) => (
                  <tr key={curso.id}>
                    <td>
                      <div className="persona__nombre">{curso.nombre}</div>
                      <div className="persona__detalle">
                        <span className="codigo">{curso.codigo}</span> · Ciclo {curso.ciclo} · {curso.facultadNombre}
                      </div>
                    </td>
                    <td>
                      <Insignia tono="tono-azul">{curso.periodo}</Insignia>
                    </td>
                    <td className="centro">{curso.creditos}</td>
                    <td>{curso.docenteNombre ?? <span className="persona__detalle">Sin asignar</span>}</td>
                    <td>
                      <Progreso actual={curso.matriculados} total={curso.vacantes} />
                    </td>
                    <td>
                      <div className="tabla__acciones">
                        <Link to={`/cursos/${curso.id}`} className="btn-icono" aria-label={`Ver matrículas de ${curso.nombre}`} title="Matrículas">
                          <ListChecks size={17} />
                        </Link>
                        <button
                          type="button"
                          className="btn-icono btn-icono--editar"
                          onClick={() => setFormulario({ abierto: true, curso })}
                          disabled={!dependencias.datos}
                          aria-label={`Editar ${curso.nombre}`}
                          title="Editar"
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          type="button"
                          className="btn-icono btn-icono--eliminar"
                          onClick={() => setPorEliminar(curso)}
                          aria-label={`Eliminar ${curso.nombre}`}
                          title="Eliminar"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tarjeta>

      <Modal abierto={formulario.abierto} titulo={formulario.curso ? 'Editar curso' : 'Registrar curso'} onCerrar={cerrarFormulario}>
        {dependencias.error && <EstadoError mensaje={dependencias.error} onReintentar={dependencias.recargar} />}
        {dependencias.datos && (
          <CursoForm
            key={formulario.curso?.id ?? 'nuevo'}
            curso={formulario.curso}
            catalogos={dependencias.datos.catalogos}
            docentes={dependencias.datos.docentes}
            onGuardar={guardar}
            onCancelar={cerrarFormulario}
          />
        )}
      </Modal>

      <ConfirmDialog
        abierto={Boolean(porEliminar)}
        titulo="Eliminar curso"
        mensaje={porEliminar && `¿Está seguro de eliminar el curso ${porEliminar.nombre} (${porEliminar.codigo}, ${porEliminar.periodo})?`}
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setPorEliminar(null)}
      />
    </>
  );
}
