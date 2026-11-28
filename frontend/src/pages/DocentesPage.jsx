import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, SearchX, Trash2, UserPlus } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta } from '../components/ui/Tarjeta';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { Insignia } from '../components/ui/Insignia';
import { Persona } from '../components/ui/Persona';
import { DocenteForm } from '../components/docentes/DocenteForm';
import { useColeccion } from '../hooks/useColeccion';
import { useSolicitud } from '../hooks/useSolicitud';
import { useToast } from '../hooks/useToast';
import { docenteService } from '../services/docenteService';
import { catalogoService } from '../services/catalogoService';

export function DocentesPage() {
  const docentes = useColeccion(docenteService.listar);
  const catalogos = useSolicitud(catalogoService.obtener);
  const toast = useToast();

  const [busqueda, setBusqueda] = useState('');
  const [formulario, setFormulario] = useState({ abierto: false, docente: null });
  const [porEliminar, setPorEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  const visibles = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return docentes.elementos;
    return docentes.elementos.filter(
      (docente) => docente.nombreCompleto.toLowerCase().includes(termino) || docente.codigo.toLowerCase().includes(termino),
    );
  }, [docentes.elementos, busqueda]);

  const cerrarFormulario = () => setFormulario({ abierto: false, docente: null });

  const guardar = async (datos) => {
    if (formulario.docente) {
      const actualizado = await docenteService.actualizar(formulario.docente.id, datos);
      docentes.actualizar(actualizado);
      toast.exito(`Los datos de ${actualizado.nombreCompleto} se actualizaron correctamente.`);
    } else {
      const creado = await docenteService.crear(datos);
      docentes.agregar(creado);
      toast.exito(`${creado.nombreCompleto} fue registrado correctamente.`);
    }
    cerrarFormulario();
  };

  const confirmarEliminacion = async () => {
    setEliminando(true);
    try {
      await docenteService.eliminar(porEliminar.id);
      docentes.eliminar(porEliminar.id);
      toast.exito(`${porEliminar.nombreCompleto} fue eliminado del sistema.`);
      setPorEliminar(null);
    } catch (error) {
      toast.error(error.message);
      setPorEliminar(null);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <>
      <Encabezado titulo="Docentes" migas={[{ texto: 'Docentes' }]}>
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => setFormulario({ abierto: true, docente: null })}
          disabled={!catalogos.datos}
        >
          <Plus size={18} aria-hidden="true" />
          Nuevo docente
        </button>
      </Encabezado>

      <Tarjeta
        titulo="Plana docente"
        acciones={!docentes.cargando && <span className="contador">{docentes.elementos.length} docentes</span>}
        sinRelleno
      >
        {docentes.cargando || catalogos.cargando ? (
          <EstadoCargando mensaje="Cargando docentes..." />
        ) : docentes.error || catalogos.error ? (
          <EstadoError mensaje={docentes.error ?? catalogos.error} onReintentar={docentes.recargar} />
        ) : docentes.elementos.length === 0 ? (
          <EstadoVacio titulo="Aún no hay docentes registrados" icono={UserPlus} />
        ) : (
          <>
            <div className="herramientas">
              <div className="con-icono">
                <Search size={18} aria-hidden="true" />
                <label htmlFor="buscar-docente" className="sr-only">
                  Buscar docente
                </label>
                <input
                  id="buscar-docente"
                  type="search"
                  className="control"
                  placeholder="Buscar por nombre o código..."
                  value={busqueda}
                  onChange={(evento) => setBusqueda(evento.target.value)}
                />
              </div>
            </div>
            {visibles.length === 0 ? (
              <EstadoVacio titulo="Sin resultados" mensaje="Ningún docente coincide con la búsqueda." icono={SearchX} />
            ) : (
              <div className="tabla-contenedor">
                <table className="tabla">
                  <thead>
                    <tr>
                      <th scope="col">Docente</th>
                      <th scope="col">Código</th>
                      <th scope="col">DNI</th>
                      <th scope="col">Facultad</th>
                      <th scope="col">Categoría</th>
                      <th scope="col">
                        <span className="sr-only">Acciones</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibles.map((docente) => (
                      <tr key={docente.id}>
                        <td>
                          <Persona nombre={docente.nombreCompleto} detalle={docente.correo} />
                        </td>
                        <td className="codigo">{docente.codigo}</td>
                        <td>{docente.dni}</td>
                        <td>{docente.facultadNombre}</td>
                        <td>
                          <Insignia tono="tono-azul">{docente.categoriaDescripcion}</Insignia>
                        </td>
                        <td>
                          <div className="tabla__acciones">
                            <button
                              type="button"
                              className="btn-icono btn-icono--editar"
                              onClick={() => setFormulario({ abierto: true, docente })}
                              aria-label={`Editar a ${docente.nombreCompleto}`}
                              title="Editar"
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              type="button"
                              className="btn-icono btn-icono--eliminar"
                              onClick={() => setPorEliminar(docente)}
                              aria-label={`Eliminar a ${docente.nombreCompleto}`}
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
          </>
        )}
      </Tarjeta>

      <Modal abierto={formulario.abierto} titulo={formulario.docente ? 'Editar docente' : 'Registrar docente'} onCerrar={cerrarFormulario}>
        {catalogos.datos && (
          <DocenteForm
            key={formulario.docente?.id ?? 'nuevo'}
            docente={formulario.docente}
            catalogos={catalogos.datos}
            onGuardar={guardar}
            onCancelar={cerrarFormulario}
          />
        )}
      </Modal>

      <ConfirmDialog
        abierto={Boolean(porEliminar)}
        titulo="Eliminar docente"
        mensaje={porEliminar && `¿Está seguro de eliminar a ${porEliminar.nombreCompleto}? También se eliminará su cuenta de acceso.`}
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setPorEliminar(null)}
      />
    </>
  );
}
