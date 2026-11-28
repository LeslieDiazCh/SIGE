import { useMemo, useState } from 'react';
import { Plus, SearchX, UserPlus } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta } from '../components/ui/Tarjeta';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { EstudianteForm } from '../components/estudiantes/EstudianteForm';
import { TablaEstudiantes } from '../components/estudiantes/TablaEstudiantes';
import { BuscadorEstudiantes } from '../components/estudiantes/BuscadorEstudiantes';
import { ContadorEstudiantes } from '../components/estudiantes/ContadorEstudiantes';
import { useColeccion } from '../hooks/useColeccion';
import { useSolicitud } from '../hooks/useSolicitud';
import { useToast } from '../hooks/useToast';
import { estudianteService } from '../services/estudianteService';
import { catalogoService } from '../services/catalogoService';

function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

export function EstudiantesPage() {
  const estudiantes = useColeccion(estudianteService.listar);
  const catalogos = useSolicitud(catalogoService.obtener);
  const toast = useToast();

  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [formulario, setFormulario] = useState({ abierto: false, estudiante: null });
  const [porEliminar, setPorEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  const visibles = useMemo(() => {
    const termino = normalizar(busqueda);
    return estudiantes.elementos.filter((estudiante) => {
      const coincideTexto =
        !termino ||
        normalizar(`${estudiante.nombres} ${estudiante.apellidoPaterno} ${estudiante.apellidoMaterno}`).includes(termino) ||
        estudiante.codigo.includes(termino);
      const coincideEstado = !filtroEstado || estudiante.estado === filtroEstado;
      return coincideTexto && coincideEstado;
    });
  }, [estudiantes.elementos, busqueda, filtroEstado]);

  const abrirNuevo = () => setFormulario({ abierto: true, estudiante: null });
  const abrirEdicion = (estudiante) => setFormulario({ abierto: true, estudiante });
  const cerrarFormulario = () => setFormulario({ abierto: false, estudiante: null });

  const guardar = async (datos) => {
    if (formulario.estudiante) {
      const actualizado = await estudianteService.actualizar(formulario.estudiante.id, datos);
      estudiantes.actualizar(actualizado);
      toast.exito(`Los datos de ${actualizado.nombreCompleto} se actualizaron correctamente.`);
    } else {
      const creado = await estudianteService.crear(datos);
      estudiantes.agregar(creado);
      toast.exito(`${creado.nombreCompleto} fue registrado correctamente.`);
    }
    cerrarFormulario();
  };

  const confirmarEliminacion = async () => {
    setEliminando(true);
    try {
      await estudianteService.eliminar(porEliminar.id);
      estudiantes.eliminar(porEliminar.id);
      toast.exito(`${porEliminar.nombreCompleto} fue eliminado del sistema.`);
      setPorEliminar(null);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setEliminando(false);
    }
  };

  const limpiarFiltros = () => {
    setBusqueda('');
    setFiltroEstado('');
  };

  const listoParaMostrar = !estudiantes.cargando && !estudiantes.error && catalogos.datos;

  return (
    <>
      <Encabezado titulo="Estudiantes" migas={[{ texto: 'Estudiantes' }]}>
        <button type="button" className="btn btn--primario" onClick={abrirNuevo} disabled={!catalogos.datos}>
          <Plus size={18} aria-hidden="true" />
          Nuevo estudiante
        </button>
      </Encabezado>

      <Tarjeta
        titulo="Estudiantes registrados"
        acciones={listoParaMostrar && <ContadorEstudiantes total={estudiantes.elementos.length} visibles={visibles.length} />}
        sinRelleno
      >
        {estudiantes.cargando || catalogos.cargando ? (
          <EstadoCargando mensaje="Cargando estudiantes..." />
        ) : estudiantes.error || catalogos.error ? (
          <EstadoError
            mensaje={estudiantes.error ?? catalogos.error}
            onReintentar={() => {
              estudiantes.recargar();
              catalogos.recargar();
            }}
          />
        ) : (
          <>
            <div className="herramientas">
              <BuscadorEstudiantes
                busqueda={busqueda}
                onBuscar={setBusqueda}
                estado={filtroEstado}
                onFiltrarEstado={setFiltroEstado}
                estados={catalogos.datos.estadosEstudiante}
              />
            </div>

            {estudiantes.elementos.length === 0 ? (
              <EstadoVacio titulo="Aún no hay estudiantes registrados" mensaje="Registre al primer estudiante para comenzar." icono={UserPlus}>
                <button type="button" className="btn btn--primario" onClick={abrirNuevo}>
                  <Plus size={18} aria-hidden="true" />
                  Nuevo estudiante
                </button>
              </EstadoVacio>
            ) : visibles.length === 0 ? (
              <EstadoVacio titulo="Sin resultados" mensaje="Ningún estudiante coincide con los filtros aplicados." icono={SearchX}>
                <button type="button" className="btn btn--secundario" onClick={limpiarFiltros}>
                  Limpiar filtros
                </button>
              </EstadoVacio>
            ) : (
              <TablaEstudiantes estudiantes={visibles} onEditar={abrirEdicion} onEliminar={setPorEliminar} />
            )}
          </>
        )}
      </Tarjeta>

      <Modal
        abierto={formulario.abierto}
        titulo={formulario.estudiante ? 'Editar estudiante' : 'Registrar estudiante'}
        onCerrar={cerrarFormulario}
      >
        {catalogos.datos && (
          <EstudianteForm
            key={formulario.estudiante?.id ?? 'nuevo'}
            estudiante={formulario.estudiante}
            catalogos={catalogos.datos}
            onGuardar={guardar}
            onCancelar={cerrarFormulario}
          />
        )}
      </Modal>

      <ConfirmDialog
        abierto={Boolean(porEliminar)}
        titulo="Eliminar estudiante"
        mensaje={
          porEliminar &&
          `¿Está seguro de eliminar a ${porEliminar.nombreCompleto} (${porEliminar.codigo})? También se eliminarán sus matrículas, calificaciones y su cuenta de acceso. Esta acción no se puede deshacer.`
        }
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setPorEliminar(null)}
      />
    </>
  );
}
