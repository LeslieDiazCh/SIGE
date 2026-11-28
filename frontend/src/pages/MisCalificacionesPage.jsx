import { useMemo } from 'react';
import { Award, BookOpen, ClipboardList, Layers } from 'lucide-react';
import { Encabezado } from '../components/ui/Encabezado';
import { Tarjeta, TarjetaEstadistica } from '../components/ui/Tarjeta';
import { EstadoCargando, EstadoError, EstadoVacio } from '../components/ui/Estados';
import { TablaNotas } from '../components/cursos/TablaNotas';
import { useSolicitud } from '../hooks/useSolicitud';
import { matriculaService } from '../services/matriculaService';
import { formatearNota } from '../utils/formato';

function resumir(matriculas) {
  const calificadas = matriculas.filter((matricula) => matricula.promedio !== null);
  const creditosCalificados = calificadas.reduce((total, matricula) => total + matricula.creditos, 0);
  const ponderado =
    creditosCalificados > 0
      ? calificadas.reduce((total, matricula) => total + Number(matricula.promedio) * matricula.creditos, 0) / creditosCalificados
      : null;
  return {
    cursos: matriculas.length,
    creditos: matriculas.reduce((total, matricula) => total + matricula.creditos, 0),
    aprobados: matriculas.filter((matricula) => matricula.estado === 'APROBADO').length,
    promedioPonderado: ponderado,
  };
}

export function MisCalificacionesPage() {
  const { datos: matriculas, cargando, error, recargar } = useSolicitud(matriculaService.misMatriculas);
  const resumen = useMemo(() => (matriculas ? resumir(matriculas) : null), [matriculas]);

  return (
    <>
      <Encabezado titulo="Mis cursos y calificaciones" migas={[{ texto: 'Mis calificaciones' }]} />

      {cargando ? (
        <EstadoCargando mensaje="Cargando sus calificaciones..." />
      ) : error ? (
        <EstadoError mensaje={error} onReintentar={recargar} />
      ) : (
        <>
          <div className="rejilla rejilla--stats">
            <TarjetaEstadistica icono={BookOpen} etiqueta="Cursos matriculados" valor={resumen.cursos} tono="tono-azul" />
            <TarjetaEstadistica icono={Layers} etiqueta="Créditos" valor={resumen.creditos} tono="tono-morado" />
            <TarjetaEstadistica icono={Award} etiqueta="Cursos aprobados" valor={resumen.aprobados} tono="tono-verde" />
            <TarjetaEstadistica
              icono={ClipboardList}
              etiqueta="Promedio ponderado"
              valor={formatearNota(resumen.promedioPonderado)}
              tono="tono-cian"
            />
          </div>

          <Tarjeta titulo="Detalle de calificaciones" sinRelleno>
            {matriculas.length === 0 ? (
              <EstadoVacio titulo="Aún no tiene cursos matriculados" icono={BookOpen} />
            ) : (
              <TablaNotas
                matriculas={matriculas}
                columnaPrincipal={{
                  titulo: 'Curso',
                  render: (matricula) => (
                    <>
                      <div className="persona__nombre">{matricula.cursoNombre}</div>
                      <div className="persona__detalle">
                        <span className="codigo">{matricula.cursoCodigo}</span> · {matricula.creditos} créditos · {matricula.periodo}
                        {matricula.docenteNombre && ` · ${matricula.docenteNombre}`}
                      </div>
                    </>
                  ),
                }}
              />
            )}
          </Tarjeta>
        </>
      )}
    </>
  );
}
