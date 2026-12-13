import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import ListaMisCitas from '../components/organisms/ListaMisCitas'
import Boton from '../components/atoms/Boton'
import { useCitas } from '../context/CitasContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'

export default function MisCitas() {
  const navegar = useNavigate()
  const { citas, cargando, error, cancelar, aceptar } = useCitas()
  const [porCancelar, setPorCancelar] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [errorAccion, setErrorAccion] = useState('')

  useTituloPagina('Mis citas')

  async function ejecutar(accion, textoExito) {
    setMensaje('')
    setErrorAccion('')
    try {
      await accion()
      setMensaje(textoExito)
    } catch (e) {
      setErrorAccion(obtenerMensajeError(e))
    }
  }

  async function confirmarCancelacion() {
    const cita = porCancelar
    setPorCancelar(null)
    await ejecutar(() => cancelar(cita.id), `La cita ${cita.comprobante || cita.id} de ${cita.mascota} quedó cancelada.`)
  }

  function aceptarHorario(cita) {
    ejecutar(() => aceptar(cita.id), `Aceptaste el nuevo horario: ${cita.fecha} a las ${cita.hora}. Tu cita quedó confirmada.`)
  }

  const reprogramadas = citas.filter((c) => c.estado === 'reprogramada')

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Mis citas</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {errorAccion && <div className="alert alert-danger" role="alert">{errorAccion}</div>}
      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}

      {reprogramadas.length > 0 && (
        <div className="alert alert-warning">
          La recepción te propuso otro horario para {reprogramadas.length} cita(s). Revisa el nuevo horario y
          presiona "Aceptar horario" si te acomoda.
        </div>
      )}

      <Modal show={Boolean(porCancelar)} onHide={() => setPorCancelar(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Cancelar cita</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Cancelar la cita de {porCancelar?.mascota} del {porCancelar?.fecha} a las {porCancelar?.hora}?
        </Modal.Body>
        <Modal.Footer>
          <Boton texto="Volver" variante="secondary" onClick={() => setPorCancelar(null)} />
          <Boton texto="Sí, cancelar cita" variante="danger" onClick={confirmarCancelacion} />
        </Modal.Footer>
      </Modal>

      {cargando ? (
        <p role="status">Cargando tus citas...</p>
      ) : (
        <ListaMisCitas
          citas={citas}
          onSolicitar={() => navegar('/solicitar-cita')}
          onCancelar={setPorCancelar}
          onVerComprobante={(cita) => navegar(`/cita/${cita.id}`)}
          onAceptar={aceptarHorario}
        />
      )}
    </PlantillaPublica>
  )
}
