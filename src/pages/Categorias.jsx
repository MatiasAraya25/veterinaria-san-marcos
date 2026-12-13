import { useNavigate, useParams } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import ListaServicios from '../components/organisms/ListaServicios'
import Boton from '../components/atoms/Boton'
import { useCategorias } from '../context/CategoriasContext'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Categorias() {
  const navegar = useNavigate()
  const parametros = useParams()
  const { servicios, cargando } = useServicios()
  const { activas, error } = useCategorias()

  let visibles = servicios
  let titulo = 'Categorías de servicios'
  let descripcion = ''

  if (parametros.nombre) {
    visibles = servicios.filter((s) => s.categoria === parametros.nombre)
    titulo = parametros.nombre
    descripcion = activas.find((c) => c.nombre === parametros.nombre)?.descripcion || ''
  }
  if (parametros.texto) {
    const buscado = parametros.texto.toLowerCase()
    visibles = servicios.filter((s) => s.nombre.toLowerCase().includes(buscado))
    titulo = `Resultados para "${parametros.texto}"`
  }

  useTituloPagina(titulo)

  return (
    <PlantillaPublica>
      <h1 className="mb-2">{titulo}</h1>
      {descripcion && <p className="lead">{descripcion}</p>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <div className="d-flex flex-wrap gap-2 my-4">
        <Boton
          texto="Todas"
          variante={!parametros.nombre ? 'primary' : 'outline-primary'}
          onClick={() => navegar('/categorias')}/>
        {activas.map((c) => (
          <Boton
            key={c.id}
            texto={`${c.nombre} (${c.cantidadServicios})`}
            variante={c.nombre === parametros.nombre ? 'primary' : 'outline-primary'}
            onClick={() => navegar(`/categoria/${encodeURIComponent(c.nombre)}`)}/>
        ))}
      </div>

      {cargando ? (
        <p role="status">Cargando servicios...</p>
      ) : (
        <ListaServicios
          servicios={visibles}
          onSolicitar={(codigo) => navegar(`/solicitar-cita/${codigo}`)}
          onVerDetalle={(codigo) => navegar(`/servicios/${codigo}`)}/>
      )}
    </PlantillaPublica>
  )
}
