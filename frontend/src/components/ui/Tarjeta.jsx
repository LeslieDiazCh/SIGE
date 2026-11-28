export function Tarjeta({ titulo, acciones, children, sinRelleno = false, className = '' }) {
  return (
    <section className={`tarjeta ${className}`.trim()}>
      {(titulo || acciones) && (
        <div className="tarjeta__cabecera">
          {titulo && <h2>{titulo}</h2>}
          {acciones}
        </div>
      )}
      {sinRelleno ? children : <div className="tarjeta__cuerpo">{children}</div>}
    </section>
  );
}

export function TarjetaEstadistica({ icono: Icono, etiqueta, valor, tono }) {
  return (
    <div className="tarjeta stat">
      <div className={`stat__icono ${tono}`}>
        <Icono size={30} aria-hidden="true" />
      </div>
      <div className="stat__datos">
        <span className="stat__valor">{valor}</span>
        <span className="stat__etiqueta">{etiqueta}</span>
      </div>
    </div>
  );
}
