import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PlantillaPublica from '../components/templates/PlantillaPublica'

export default function RutaProtegida({ roles, children }) {
  const { usuario, verificando } = useAuth()

  if (verificando) {
    return (
      <PlantillaPublica>
        <p role="status">Cargando sesión...</p>
      </PlantillaPublica>
    )
  }

  if (!usuario) return <Navigate to="/login" replace />

  if (roles && !roles.includes(usuario.rol)) {
    return (
      <PlantillaPublica>
        <div className="alert alert-warning">No tienes permiso para ver esta página.</div>
      </PlantillaPublica>
    )
  }

  return children
}
