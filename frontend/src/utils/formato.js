const FORMATO_FECHA = new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });
const FORMATO_FECHA_HORA = new Intl.DateTimeFormat('es-PE', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatearFecha(valor) {
  if (!valor) return '—';
  const [anio, mes, dia] = valor.slice(0, 10).split('-').map(Number);
  return FORMATO_FECHA.format(new Date(anio, mes - 1, dia));
}

export function formatearFechaHora(valor) {
  if (!valor) return '—';
  return FORMATO_FECHA_HORA.format(new Date(valor));
}

export function formatearNota(valor) {
  if (valor === null || valor === undefined || valor === '') return '—';
  return Number(valor).toFixed(2);
}

export function iniciales(nombre = '') {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('');
}

export function fechaLocalHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

export function calcularEdad(fecha) {
  if (!fecha) return null;
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const hoy = new Date();
  let edad = hoy.getFullYear() - anio;
  const aunNoCumple = hoy.getMonth() + 1 < mes || (hoy.getMonth() + 1 === mes && hoy.getDate() < dia);
  if (aunNoCumple) edad -= 1;
  return edad;
}

export function calcularPromedio(practicas, parcial, final) {
  const notas = [practicas, parcial, final];
  if (notas.some((nota) => nota === '' || nota === null || nota === undefined || Number.isNaN(Number(nota)))) {
    return null;
  }
  const promedio = Number(practicas) * 0.3 + Number(parcial) * 0.3 + Number(final) * 0.4;
  return Math.round(promedio * 100) / 100;
}

export function estadoPorPromedio(promedio) {
  if (promedio === null || promedio === undefined) return 'PENDIENTE';
  return Math.round(promedio) >= 11 ? 'APROBADO' : 'DESAPROBADO';
}
