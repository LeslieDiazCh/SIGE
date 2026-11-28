import { BookOpen, ClipboardCheck, GraduationCap, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta, TarjetaEstadistica } from '../components/ui/Tarjeta';
import { EstadoCargando, EstadoError } from '../components/ui/Estados';
import { Persona } from '../components/ui/Persona';
import { InsigniaEstado } from '../components/ui/Insignia';
import { useSolicitud } from '../hooks/useSolicitud';
import { dashboardService } from '../services/dashboardService';
import { formatearFechaHora } from '../utils/formato';

const RELLENO_ESTADO = {
  ACTIVO: 'relleno-verde',
  RESERVA: 'relleno-naranja',
  RETIRADO: 'relleno-rojo',
  EGRESADO: 'relleno-morado',
};

const formatoNumero = new Intl.NumberFormat('es-PE');

function GraficoFacultades({ datos }) {
  const maximo = Math.max(...datos.map((item) => item.total), 1);
  return (
    <figure>
      <div className="barras" aria-hidden="true">
        {datos.map((item) => (
          <div key={item.codigo} className="barras__columna">
            <span className="barras__valor">{item.total}</span>
            <div className="barras__barra" style={{ height: `${(item.total / maximo) * 85}%` }} />
          </div>
        ))}
      </div>
      <div className="barras__etiquetas" aria-hidden="true">
        {datos.map((item) => (
          <span key={item.codigo} title={item.descripcion}>
            {item.descripcion}
          </span>
        ))}
      </div>
      <figcaption className="sr-only">
        {datos.map((item) => `${item.descripcion}: ${item.total} estudiantes`).join('. ')}
      </figcaption>
    </figure>
  );
}

function DistribucionEstados({ datos, total }) {
  return (
    <div className="distribucion">
      {datos.map((item) => {
        const porcentaje = total > 0 ? (item.total / total) * 100 : 0;
        return (
          <div key={item.codigo} className="distribucion__fila">
            <span>{item.descripcion}</span>
            <div
              className="distribucion__pista"
              role="progressbar"
              aria-label={item.descripcion}
              aria-valuenow={item.total}
              aria-valuemin={0}
              aria-valuemax={total}
            >
              <div className={`distribucion__relleno ${RELLENO_ESTADO[item.codigo]}`} style={{ width: `${porcentaje}%` }} />
            </div>
            <strong className="numero">{item.total}</strong>
          </div>
        );
      })}
    </div>
  );
}

export function DashboardPage() {
  const { datos, cargando, error, recargar } = useSolicitud(dashboardService.resumen);

  if (cargando) return <EstadoCargando mensaje="Cargando panel principal..." />;
  if (error) return <EstadoError mensaje={error} onReintentar={recargar} />;

  return (
    <>
      <Encabezado titulo="Panel principal" migas={[{ texto: 'Administrador' }]} />

      <div className="rejilla rejilla--stats">
        <TarjetaEstadistica icono={GraduationCap} etiqueta="Estudiantes" valor={formatoNumero.format(datos.totalEstudiantes)} tono="tono-verde" />
        <TarjetaEstadistica icono={Presentation} etiqueta="Docentes" valor={formatoNumero.format(datos.totalDocentes)} tono="tono-azul" />
        <TarjetaEstadistica icono={BookOpen} etiqueta="Cursos" valor={formatoNumero.format(datos.totalCursos)} tono="tono-morado" />
        <TarjetaEstadistica icono={ClipboardCheck} etiqueta="Matrículas" valor={formatoNumero.format(datos.totalMatriculas)} tono="tono-rojo" />
      </div>

      <div className="rejilla rejilla--dos bloque">
        <Tarjeta titulo="Estudiantes por facultad">
          <GraficoFacultades datos={datos.estudiantesPorFacultad} />
        </Tarjeta>
        <Tarjeta titulo="Estudiantes por estado">
          <DistribucionEstados datos={datos.estudiantesPorEstado} total={datos.totalEstudiantes} />
          <p className="persona__detalle texto-pie">
            {datos.estudiantesActivos} de {datos.totalEstudiantes} estudiantes se encuentran activos en el periodo.
          </p>
        </Tarjeta>
      </div>

      <Tarjeta titulo="Últimos estudiantes registrados" acciones={<Link to="/estudiantes">Ver todos</Link>}>
        <ul className="actividad">
          {datos.ultimosEstudiantes.map((estudiante) => (
            <li key={estudiante.id}>
              <Persona nombre={estudiante.nombreCompleto} detalle={`${estudiante.codigo} · ${estudiante.escuela}`} />
              <InsigniaEstado estado={estudiante.estado} descripcion={estudiante.estadoDescripcion} />
              <span className="actividad__fecha">{formatearFechaHora(estudiante.fechaRegistro)}</span>
            </li>
          ))}
        </ul>
      </Tarjeta>
    </>
  );
}
