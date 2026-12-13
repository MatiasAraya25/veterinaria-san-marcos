import { useNavigate, useParams } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import Boton from '../components/atoms/Boton'
import { buscarEntrada } from '../data/blog'
import { formatoFecha } from '../utils/formato'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function DetalleBlog() {
  const navegar = useNavigate()
  const { id } = useParams()
  const entrada = buscarEntrada(id)

  useTituloPagina(entrada ? entrada.titulo : 'Entrada no encontrada')

  if (!entrada) {
    return (
      <PlantillaPublica>
        <h1 className="h3">Entrada no encontrada</h1>
        <Boton texto="Volver al blog" onClick={() => navegar('/blog')}/>
      </PlantillaPublica>
    )
  }

  return (
    <PlantillaPublica>
      <article className="mx-auto" style={{ maxWidth: '720px' }}>
        <h1 className="mb-2">{entrada.titulo}</h1>
        <p className="text-muted">
          <time dateTime={entrada.fecha}>{formatoFecha(entrada.fecha)}</time> · {entrada.autor}
        </p>
        {entrada.parrafos.map((texto) => (
          <p key={texto.slice(0, 30)}>{texto}</p>
        ))}
        <div className="d-flex flex-wrap gap-2 mt-4">
          <Boton texto="Volver al blog" variante="outline-primary" onClick={() => navegar('/blog')}/>
          <Boton texto="Solicitar una cita" onClick={() => navegar('/solicitar-cita')}/>
        </div>
      </article>
    </PlantillaPublica>
  )
}
