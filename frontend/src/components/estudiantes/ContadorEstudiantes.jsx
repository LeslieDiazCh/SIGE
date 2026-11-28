import { Users } from 'lucide-react';

export function ContadorEstudiantes({ total, visibles }) {
  const filtrado = visibles !== total;
  return (
    <span className="contador" aria-live="polite">
      <Users size={16} aria-hidden="true" />
      {filtrado ? (
        <>
          Mostrando <strong>{visibles}</strong> de <strong>{total}</strong> estudiantes
        </>
      ) : (
        <>
          <strong>{total}</strong> {total === 1 ? 'estudiante registrado' : 'estudiantes registrados'}
        </>
      )}
    </span>
  );
}
