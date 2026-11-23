import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import ListaMisCitas from '../components/organisms/ListaMisCitas'
import Boton from '../components/atoms/Boton'
import { useCitas } from '../context/CitasContext'
import { obtenerMensajeError } from '../services/api'

export default function MisCitas() {
  const navigate = useNavigate()
  const { citas, cargando, error, cancelar } = useCitas()
  const [porCancelar, setPorCancelar] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [errorAccion, setErrorAccion] = useState('')

  async function confirmarCancelacion() {
    setMensaje('')
    setErrorAccion('')
    try {
      await cancelar(porCancelar.id)
      setMensaje(`La cita #${porCancelar.id} de ${porCancelar.mascota} quedó cancelada.`)
    } catch (e) {
      setErrorAccion(obtenerMensajeError(e))
    }
    setPorCancelar(null)
  }

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Mis citas</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {errorAccion && <div className="alert alert-danger">{errorAccion}</div>}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      {porCancelar && (
        <div className="alert alert-warning">
          <p>¿Cancelar la cita #{porCancelar.id} de {porCancelar.mascota} del {porCancelar.fecha} a las {porCancelar.hora}?</p>
          <div className="d-flex gap-2">
            <Boton texto="Sí, cancelar cita" variante="danger" onClick={confirmarCancelacion} />
            <Boton texto="Volver" variante="secondary" onClick={() => setPorCancelar(null)} />
          </div>
        </div>
      )}

      {cargando ? (
        <p role="status">Cargando tus citas...</p>
      ) : (
        <ListaMisCitas
          citas={citas}
          onSolicitar={() => navigate('/solicitar-cita')}
          onCancelar={setPorCancelar}
        />
      )}
    </PlantillaPublica>
  )
}
