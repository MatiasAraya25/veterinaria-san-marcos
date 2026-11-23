import { useNavigate } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import ListaServicios from '../components/organisms/ListaServicios'
import { useServicios } from '../context/ServiciosContext'

export default function Servicios() {
  const navigate = useNavigate()
  const { servicios, cargando, error } = useServicios()

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Servicios Veterinaria San Marcos</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {cargando ? (
        <p role="status">Cargando servicios...</p>
      ) : (
        <ListaServicios
          servicios={servicios}
          onSolicitar={(codigo) => navigate(`/solicitar-cita/${codigo}`)}
          onVerDetalle={(codigo) => navigate(`/servicios/${codigo}`)}
        />
      )}
    </PlantillaPublica>
  )
}
