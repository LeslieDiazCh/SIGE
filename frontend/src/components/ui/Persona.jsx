import { iniciales } from '../../utils/formato';

const TONOS = ['tono-azul', 'tono-verde', 'tono-morado', 'tono-naranja', 'tono-cian', 'tono-rojo'];

function tonoPara(texto) {
  const suma = [...texto].reduce((total, caracter) => total + caracter.charCodeAt(0), 0);
  return TONOS[suma % TONOS.length];
}

export function Persona({ nombre, detalle }) {
  return (
    <div className="persona">
      <span className={`persona__avatar ${tonoPara(nombre)}`} aria-hidden="true">
        {iniciales(nombre)}
      </span>
      <div>
        <div className="persona__nombre">{nombre}</div>
        {detalle && <div className="persona__detalle">{detalle}</div>}
      </div>
    </div>
  );
}
