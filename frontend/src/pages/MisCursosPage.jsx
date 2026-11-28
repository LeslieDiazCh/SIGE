import { Link } from 'react-router-dom';
import { BookOpen, ClipboardPen } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { Insignia } from '../components/ui/Insignia';
import { Progreso } from '../components/cursos/Progreso';
import { useSolicitud } from '../hooks/useSolicitud';
import { matriculaService } from '../services/matriculaService';

export function MisCursosPage() {
  const { datos: cursos, cargando, error, recargar } = useSolicitud(matriculaService.misCursos);

  return (
    <>
      <Encabezado titulo="Mis cursos" migas={[{ texto: 'Mis cursos' }]} />

      {cargando ? (
        <EstadoCargando mensaje="Cargando sus cursos..." />
      ) : error ? (
        <EstadoError mensaje={error} onReintentar={recargar} />
      ) : cursos.length === 0 ? (
        <div className="tarjeta">
          <EstadoVacio titulo="No tiene cursos asignados" mensaje="Cuando se le asigne un curso aparecerá en esta sección." icono={BookOpen} />
        </div>
      ) : (
        <div className="cursos-grid">
          {cursos.map((curso) => (
            <article key={curso.id} className="tarjeta curso-tarjeta">
              <div className="curso-tarjeta__meta">
                <Insignia tono="tono-azul">{curso.periodo}</Insignia>
                <Insignia tono="tono-gris">{curso.creditos} créditos</Insignia>
                <Insignia tono="tono-gris">Ciclo {curso.ciclo}</Insignia>
              </div>
              <div>
                <h3>{curso.nombre}</h3>
                <p className="persona__detalle">
                  <span className="codigo">{curso.codigo}</span> · {curso.facultadNombre}
                </p>
              </div>
              <Progreso actual={curso.matriculados} total={curso.vacantes} />
              <Link to={`/mis-cursos/${curso.id}`} className="btn btn--primario">
                <ClipboardPen size={16} aria-hidden="true" />
                Registrar calificaciones
              </Link>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
