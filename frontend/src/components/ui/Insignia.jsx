const TONOS_ESTADO = {
  ACTIVO: 'tono-verde',
  RESERVA: 'tono-naranja',
  RETIRADO: 'tono-rojo',
  EGRESADO: 'tono-morado',
  APROBADO: 'tono-verde',
  DESAPROBADO: 'tono-rojo',
  PENDIENTE: 'tono-gris',
};

const TEXTOS_ESTADO = {
  APROBADO: 'Aprobado',
  DESAPROBADO: 'Desaprobado',
  PENDIENTE: 'Pendiente',
};

export function Insignia({ tono = 'tono-gris', children }) {
  return <span className={`insignia ${tono}`}>{children}</span>;
}

export function InsigniaEstado({ estado, descripcion }) {
  return <Insignia tono={TONOS_ESTADO[estado]}>{descripcion ?? TEXTOS_ESTADO[estado] ?? estado}</Insignia>;
}
