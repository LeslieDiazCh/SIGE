import { BookOpen, ClipboardList, GraduationCap, LayoutDashboard, Presentation } from 'lucide-react';

export const NAVEGACION_POR_ROL = {
  ADMIN: [
    { ruta: '/dashboard', texto: 'Panel principal', icono: LayoutDashboard },
    { ruta: '/estudiantes', texto: 'Estudiantes', icono: GraduationCap },
    { ruta: '/docentes', texto: 'Docentes', icono: Presentation },
    { ruta: '/cursos', texto: 'Cursos y matrículas', icono: BookOpen },
  ],
  DOCENTE: [{ ruta: '/mis-cursos', texto: 'Mis cursos', icono: BookOpen }],
  ESTUDIANTE: [{ ruta: '/mis-calificaciones', texto: 'Mis calificaciones', icono: ClipboardList }],
};

export const RUTA_INICIAL_POR_ROL = {
  ADMIN: '/dashboard',
  DOCENTE: '/mis-cursos',
  ESTUDIANTE: '/mis-calificaciones',
};

export const PERIODO_ACADEMICO = '2026-II';

export function destinoTrasLogin(rol, rutaSolicitada) {
  const permitida = rutaSolicitada && NAVEGACION_POR_ROL[rol]?.some(({ ruta }) => rutaSolicitada.startsWith(ruta));
  return permitida ? rutaSolicitada : RUTA_INICIAL_POR_ROL[rol];
}
