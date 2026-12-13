import { clinica, urlMapaEmbebido, urlComoLlegar } from '../../data/clinica'

function MapaClinica({ alto = 320 }) {
  return (
    <section aria-labelledby="titulo-mapa" className="card shadow-sm">
      <div className="card-body">
        <h2 id="titulo-mapa" className="h5">¿Dónde estamos?</h2>
        <p className="mb-2">
          <strong>{clinica.direccion}</strong>
        </p>
        <div className="mb-3">
          <iframe
            title={`Mapa de ${clinica.nombre} en Rancagua`}
            src={urlMapaEmbebido(clinica)}
            width="100%"
            height={alto}
            className="border rounded"
            loading="lazy"/>
        </div>
        <h3 className="h6">Cómo llegar</h3>
        <ul className="small">
          {clinica.indicaciones.map((texto) => (
            <li key={texto}>{texto}</li>
          ))}
        </ul>
        <a className="btn btn-outline-primary" href={urlComoLlegar(clinica)} target="_blank" rel="noreferrer">
          Abrir indicaciones en Google Maps
        </a>
      </div>
    </section>
  )
}

export default MapaClinica
