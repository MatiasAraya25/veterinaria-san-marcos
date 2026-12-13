import { formatoFecha } from '../../utils/formato';

function TarjetaDiasCriticos({ dias = [], cargando = false, error = '' }) {
  const criticos = dias.filter((d) => d.critico);

  return (
    <section className="card h-100 shadow-sm" aria-labelledby="titulo-criticos">
      <div className="card-body">
        <h2 id="titulo-criticos" className="h5">Ítems críticos de disponibilidad</h2>
        <p className="small text-muted">
          Próximos 7 días. Un día es crítico cuando le quedan 3 bloques libres o menos.
        </p>

        {cargando && <p role="status">Calculando disponibilidad...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!cargando && !error && (
          <>
            {criticos.length === 0 ? (
              <div className="alert alert-success mb-3">No hay días críticos esta semana.</div>
            ) : (
              <div className="alert alert-danger mb-3">
                {criticos.length} día(s) con disponibilidad reducida.
              </div>
            )}
            <ul className="list-group">
              {dias.map((d) => (
                <li
                  key={d.fecha}
                  className={`list-group-item d-flex justify-content-between align-items-center ${d.critico ? 'list-group-item-danger' : ''}`}
                >
                  <span>{formatoFecha(d.fecha)}</span>
                  <span className="small">
                    {d.libres} libre(s) de {d.bloques}
                    {d.critico && <span className="badge bg-danger ms-2">Crítico</span>}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

export default TarjetaDiasCriticos;
