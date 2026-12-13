import { Navigate } from 'react-router-dom'
import { useAutenticacion } from '../context/AutenticacionContext'
import PlantillaPublica from '../components/templates/PlantillaPublica'

export default function RutaProtegida({ roles, children }) {
  const { usuario, verificando } = useAutenticacion()

  if (verificando) {
    return (
      <PlantillaPublica>
        <p role="status">Cargando sesión...</p>
      </PlantillaPublica>
    )
  }

  if (!usuario) return <Navigate to="/iniciar-sesion" replace />

  if (roles && !roles.includes(usuario.rol)) {
    return (
      <PlantillaPublica>
        <div className="alert alert-warning">No tienes permiso para ver esta página.</div>
      </PlantillaPublica>
    )
  }

  return children
}
