import { useNavigate } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import Boton from '../components/atoms/Boton'
import TarjetaServicio from '../components/molecules/TarjetaServicio'
import { useCategorias } from '../context/CategoriasContext'
import { useServicios } from '../context/ServiciosContext'

export default function Inicio() {
  const navegar = useNavigate()
  const { activas } = useCategorias()
  const { servicios } = useServicios()
  const destacados = servicios.filter((s) => s.destacado)

  return (
    <PlantillaPublica>
      <section className="bg-light py-5 text-center" aria-labelledby="titulo-inicio">
        <h1 id="titulo-inicio" className="display-5 fw-bold">Veterinaria San Marcos</h1>
        <p className="lead mb-4">
          Cuidamos a tu mascota en Rancagua. Revisa nuestros servicios y solicita tu cita en línea.
        </p>
        <Boton texto="Ver servicios" onClick={() => navegar('/servicios')} />
      </section>

      {destacados.length > 0 && (
        <section className="pt-5" aria-labelledby="titulo-destacados">
          <h2 id="titulo-destacados" className="h3 text-center mb-4">Servicios destacados</h2>
          <div className="row g-3">
            {destacados.map((servicio) => (
              <div key={servicio.codigo} className="col-12 col-md-6 col-lg-3">
                <TarjetaServicio
                  servicio={servicio}
                  onSolicitar={(codigo) => navegar(`/solicitar-cita/${codigo}`)}
                  onVerDetalle={(codigo) => navegar(`/servicios/${codigo}`)} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-5" aria-labelledby="titulo-categorias">
        <h2 id="titulo-categorias" className="h3 text-center mb-4">¿Qué ofrecemos?</h2>
        <div className="row g-3">
          {activas.map((c) => (
            <div key={c.id} className="col-12 col-md-6 col-lg-4">
              <article className="card h-100 shadow-sm">
                <div className="card-body">
                  <h3 className="h5 card-title">{c.nombre}</h3>
                  <p className="card-text">{c.descripcion}</p>
                  <a
                    href={`/categoria/${encodeURIComponent(c.nombre)}`}
                    onClick={(e) => {
                      e.preventDefault()
                      navegar(`/categoria/${encodeURIComponent(c.nombre)}`)
                    }}>
                    Ver {c.cantidadServicios} servicio(s)
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </PlantillaPublica>
  )
}
