import { useNavigate } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import Boton from '../components/atoms/Boton'
import { entradas } from '../data/blog'
import { formatoFecha } from '../utils/formato'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Blog() {
  const navegar = useNavigate()

  useTituloPagina('Blog')

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Blog</h1>
      <div className="row g-4">
        {entradas.map((entrada) => (
          <div key={entrada.id} className="col-12 col-md-6">
            <article className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h2 className="h5 card-title">{entrada.titulo}</h2>
                <p className="small text-muted">
                  <time dateTime={entrada.fecha}>{formatoFecha(entrada.fecha)}</time> · {entrada.autor}
                </p>
                <p className="card-text flex-grow-1">{entrada.resumen}</p>
                <div>
                  <Boton texto="Leer más" variante="outline-primary" onClick={() => navegar(`/blog/${entrada.id}`)}/>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </PlantillaPublica>
  )
}
