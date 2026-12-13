import { useNavigate, useParams } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import EtiquetaEspecie from '../components/atoms/EtiquetaEspecie'
import Boton from '../components/atoms/Boton'
import { useServicios } from '../context/ServiciosContext'
import { formatoCLP } from '../utils/formato'

export default function DetalleServicio() {
  const navegar = useNavigate()
  const parametros = useParams()
  const { servicios, cargando } = useServicios()
  const servicio = servicios.find((s) => s.codigo === parametros.codigo)

  function ir(evento, ruta) {
    evento.preventDefault()
    navegar(ruta)
  }

  if (cargando) {
    return <PlantillaPublica><p role="status">Cargando servicio...</p></PlantillaPublica>
  }

  if (!servicio) {
    return (
      <PlantillaPublica>
        <h1 className="h3">Servicio no encontrado</h1>
        <p>No existe un servicio con el código "{parametros.codigo}".</p>
        <Boton texto="Ir a servicios" onClick={() => navegar('/servicios')} />
      </PlantillaPublica>
    )
  }

  const { codigo, categoria, nombre, especie, duracion, precio, observaciones } = servicio

  return (
    <PlantillaPublica>
      <nav aria-label="Ruta de navegación">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a href="/" onClick={(e) => ir(e, '/')}>Inicio</a>
          </li>
          <li className="breadcrumb-item">
            <a href="/servicios" onClick={(e) => ir(e, '/servicios')}>Servicios</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{nombre}</li>
        </ol>
      </nav>

      <article className="card shadow-sm">
        <div className="card-body">
          <header className="d-flex justify-content-between align-items-start mb-3">
            <p className="text-muted mb-0">{categoria}</p>
            <EtiquetaEspecie especie={especie} />
          </header>

          <h1 className="h2">{nombre}</h1>

          <dl className="row mt-3">
            <dt className="col-sm-3">Código</dt>
            <dd className="col-sm-9">{codigo}</dd>
            <dt className="col-sm-3">Duración</dt>
            <dd className="col-sm-9">{duracion}</dd>
            <dt className="col-sm-3">Precio</dt>
            <dd className="col-sm-9">
              <data value={precio} className="fw-bold">{formatoCLP(precio)}</data>
            </dd>
            {observaciones && (
              <>
                <dt className="col-sm-3">Observaciones</dt>
                <dd className="col-sm-9">{observaciones}</dd>
              </>
            )}
          </dl>

          <footer className="d-flex gap-2">
            <Boton texto="Solicitar cita" onClick={() => navegar(`/solicitar-cita/${codigo}`)} />
            <Boton texto="Volver" variante="outline-secondary" onClick={() => navegar(-1)} />
          </footer>
        </div>
      </article>
    </PlantillaPublica>
  )
}