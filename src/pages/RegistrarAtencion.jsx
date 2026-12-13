import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioAtencion from '../components/organisms/FormularioAtencion'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import { obtenerHistorial, registrarAtencion } from '../services/mascotaService'

const ESTADOS_PARA_ATENDER = ['pendiente', 'confirmada', 'reprogramada']

export default function RegistrarAtencion() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [historial, setHistorial] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useTituloPagina('Registrar atención')

  useEffect(() => {
    let activo = true
    obtenerHistorial(id)
      .then((datos) => {
        if (activo) setHistorial(datos)
      })
      .catch((e) => {
        if (activo) setError(obtenerMensajeError(e))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [id])

  async function guardar(dto) {
    setGuardando(true)
    setError('')
    try {
      await registrarAtencion(id, dto)
      navegar(`/mascotas/${id}?registrada=1`)
    } catch (e) {
      setError(obtenerMensajeError(e))
      setGuardando(false)
    }
  }

  if (cargando) {
    return <PlantillaAdmin><p role="status">Cargando paciente...</p></PlantillaAdmin>
  }

  if (!historial) {
    return (
      <PlantillaAdmin>
        <div className="alert alert-danger" role="alert">{error || 'No encontramos esa mascota.'}</div>
        <Link to="/admin/pacientes" className="btn btn-primary">Volver a pacientes</Link>
      </PlantillaAdmin>
    )
  }

  const { mascota, citas } = historial
  const citasParaAtender = citas.filter((c) => ESTADOS_PARA_ATENDER.includes(c.estado))

  return (
    <PlantillaAdmin>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
        <div>
          <h1 className="mb-1">Atención de {mascota.nombre}</h1>
          <p className="text-muted mb-0">
            {mascota.especie}{mascota.raza ? ` · ${mascota.raza}` : ''} · Dueño: {mascota.duenoNombre}
            {mascota.peso ? ` · Último peso: ${mascota.peso} kg` : ''}
          </p>
        </div>
        <Link to={`/mascotas/${mascota.id}`} className="btn btn-outline-secondary">Ver historial</Link>
      </div>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <FormularioAtencion citas={citasParaAtender} guardando={guardando} onGuardar={guardar}/>
    </PlantillaAdmin>
  )
}
