import { Link } from 'react-router-dom';

export function Encabezado({ titulo, migas = [], children }) {
  return (
    <div className="encabezado">
      <div>
        <nav className="migas" aria-label="Ruta de navegación">
          <ol>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            {migas.map((miga) => (
              <li key={miga.texto}>{miga.ruta ? <Link to={miga.ruta}>{miga.texto}</Link> : miga.texto}</li>
            ))}
          </ol>
        </nav>
        <h1>{titulo}</h1>
      </div>
      {children && <div className="encabezado__acciones">{children}</div>}
    </div>
  );
}
