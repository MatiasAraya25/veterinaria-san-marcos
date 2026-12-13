import { useNavigate } from 'react-router-dom'
import BarraNavegacion from '../organisms/BarraNavegacion'
import PiePagina from '../organisms/PiePagina'
import { useAutenticacion } from '../../context/AutenticacionContext'
import { useCategorias } from '../../context/CategoriasContext'

function PlantillaAdmin(props) {
  const navegar = useNavigate()
  const { usuario, esAdmin, esPersonal, cerrarSesion } = useAutenticacion()
  const { activas } = useCategorias()

  function salir() {
    cerrarSesion()
    navegar('/')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <BarraNavegacion
        categorias={activas.map((c) => c.nombre)}
        usuario={usuario}
        esAdmin={esAdmin}
        esPersonal={esPersonal}
        onCerrarSesion={salir}
        onNavegar={navegar}
        onBuscar={(texto) => navegar(`/buscar/${encodeURIComponent(texto)}`)}/>
      <main className="container flex-grow-1 py-4">
        <p className="etiqueta-admin">Panel de administración</p>
        {props.children}
      </main>
      <PiePagina onNavegar={navegar}/>
    </div>
  )
}

export default PlantillaAdmin
