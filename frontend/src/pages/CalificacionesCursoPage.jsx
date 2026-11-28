import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Info, Users } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta } from '../components/ui/Tarjeta';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { FilaCalificacion } from '../components/cursos/FilaCalificacion';
import { useSolicitud } from '../hooks/useSolicitud';
import { useToast } from '../hooks/useToast';
import { cursoService } from '../services/cursoService';
import { matriculaService } from '../services/matriculaService';

export function CalificacionesCursoPage() {
  const { id } = useParams();
  const toast = useToast();

  const cargar = useCallback(
    () => Promise.all([cursoService.obtener(id), cursoService.listarMatriculas(id)]).then(([curso, matriculas]) => ({ curso, matriculas })),
    [id],
  );
  const { datos, cargando, error, recargar } = useSolicitud(cargar);

  const guardarNotas = async (matricula, notas) => {
    try {
      const actualizada = await matriculaService.calificar(matricula.id, notas);
      toast.exito(`Calificaciones de ${actualizada.estudianteNombre} registradas.`);
      return actualizada;
    } catch (err) {
      const detalle = Object.values(err.fieldErrors ?? {})[0];
      toast.error(detalle ?? err.message);
      throw err;
    }
  };

  if (cargando) return <EstadoCargando mensaje="Cargando estudiantes del curso..." />;
  if (error) return <EstadoError mensaje={error} onReintentar={recargar} />;

  const { curso, matriculas } = datos;

  return (
    <>
      <Encabezado titulo={curso.nombre} migas={[{ texto: 'Mis cursos', ruta: '/mis-cursos' }, { texto: curso.codigo }]} />

      <Tarjeta className="bloque">
        <p className="nota-informativa">
          <Info size={16} aria-hidden="true" />
          Ingrese notas de 0 a 20 con hasta 2 decimales. El promedio se calcula como Prácticas 30% + Parcial 30% + Final 40% y se
          aprueba con un promedio redondeado de 11 o más.
        </p>
      </Tarjeta>

      <Tarjeta titulo={`Registro de calificaciones · ${curso.periodo}`} sinRelleno>
        {matriculas.length === 0 ? (
          <EstadoVacio titulo="No hay estudiantes matriculados" icono={Users} />
        ) : (
          <div className="tabla-contenedor">
            <table className="tabla">
              <thead>
                <tr>
                  <th scope="col">Estudiante</th>
                  <th scope="col" className="numero">
                    Prácticas (30%)
                  </th>
                  <th scope="col" className="numero">
                    Parcial (30%)
                  </th>
                  <th scope="col" className="numero">
                    Final (40%)
                  </th>
                  <th scope="col" className="numero">
                    Promedio
                  </th>
                  <th scope="col">Estado</th>
                  <th scope="col">
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {matriculas.map((matricula) => (
                  <FilaCalificacion key={matricula.id} matricula={matricula} onGuardar={guardarNotas} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </>
  );
}
