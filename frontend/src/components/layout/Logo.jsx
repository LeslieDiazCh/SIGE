import { GraduationCap } from 'lucide-react';

export function Logo({ tamano = 40 }) {
  return (
    <span className="sidebar__logo" style={{ width: tamano, height: tamano }} aria-hidden="true">
      <GraduationCap size={Math.round(tamano * 0.6)} color="#ffffff" />
    </span>
  );
}
