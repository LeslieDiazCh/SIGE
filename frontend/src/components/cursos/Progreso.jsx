export function Progreso({ actual, total }) {
  const porcentaje = total > 0 ? Math.min(100, Math.round((actual / total) * 100)) : 0;
  return (
    <div className="progreso" title={`${actual} de ${total} vacantes ocupadas`}>
      <div className="progreso__pista" role="progressbar" aria-valuenow={actual} aria-valuemin={0} aria-valuemax={total}>
        <div className="progreso__relleno" style={{ width: `${porcentaje}%` }} />
      </div>
      <span>
        {actual}/{total}
      </span>
    </div>
  );
}
