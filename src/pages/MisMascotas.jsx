import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioMascota from '../components/organisms/FormularioMascota'
import TarjetaMascota from '../components/molecules/TarjetaMascota'
import AvisoVacunas from '../components/molecules/AvisoVacunas'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import * as mascotaService from '../services/mascotaService'

export default function MisMascotas() {
  const navegar = useNavigate()
  const [mascotas, setMascotas] = useState([])
  const [vacunas, setVacunas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [enEdicion, setEnEdicion] = useState(null)
  const [guardadas, setGuardadas] = useState(0)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  useTituloPagina('Mis mascotas')

  useEffect(() => {
    let activo = true
    Promise.all([mascotaService.listarMisMascotas(), mascotaService.listarVacunasPorVencer(30)])
      .then(([listaMascotas, listaVacunas]) => {
        if (!activo) return
        setMascotas(listaMascotas)
        setVacunas(listaVacunas)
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
  }, [])

  async function guardar(dto) {
    setGuardando(true)
    setMensaje('')
    setError('')
    try {
      if (enEdicion) {
        const actualizada = await mascotaService.actualizarMascota(enEdicion.id, dto)
        setMascotas((anteriores) => anteriores.map((m) => (m.id === actualizada.id ? actualizada : m)))
        setMensaje(`Se actualizó la ficha de ${actualizada.nombre}.`)
        setEnEdicion(null)
      } else {
        const nueva = await mascotaService.crearMascota(dto)
        setMascotas((anteriores) => [...anteriores, nueva].sort((a, b) => a.nombre.localeCompare(b.nombre)))
        setMensaje(`${nueva.nombre} quedó registrada. Ya puedes pedirle una cita.`)
      }
      setGuardadas((anterior) => anterior + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setGuardando(false)
    }
  }

  const claveFormulario = enEdicion ? `editar-${enEdicion.id}` : `nueva-${guardadas}`

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Mis mascotas</h1>

      <AvisoVacunas vacunas={vacunas}/>
      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <Row className="g-4">
        <Col xs={12} lg={5}>
          <FormularioMascota
            key={claveFormulario}
            mascota={enEdicion}
            guardando={guardando}
            onGuardar={guardar}
            onCancelar={enEdicion ? () => setEnEdicion(null) : undefined}/>
        </Col>
        <Col xs={12} lg={7}>
          {cargando ? (
            <p role="status">Cargando tus mascotas...</p>
          ) : mascotas.length === 0 ? (
            <div className="alert alert-info">Aún no registras mascotas. Usa el formulario para agregar la primera.</div>
          ) : (
            <Row xs={1} md={2} className="g-3">
              {mascotas.map((m) => (
                <Col key={m.id}>
                  <TarjetaMascota
                    mascota={m}
                    onVerFicha={(mascota) => navegar(`/mascotas/${mascota.id}`)}
                    onEditar={setEnEdicion}/>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
