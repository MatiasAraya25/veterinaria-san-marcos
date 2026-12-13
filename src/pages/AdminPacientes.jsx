import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Modal } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioMascota from '../components/organisms/FormularioMascota'
import TablaMascotas from '../components/organisms/TablaMascotas'
import AvisoVacunas from '../components/molecules/AvisoVacunas'
import CampoTexto from '../components/atoms/CampoTexto'
import Boton from '../components/atoms/Boton'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import * as mascotaService from '../services/mascotaService'

export default function AdminPacientes() {
  const navegar = useNavigate()
  const [mascotas, setMascotas] = useState([])
  const [duenos, setDuenos] = useState([])
  const [vacunas, setVacunas] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [enEdicion, setEnEdicion] = useState(null)
  const [creadas, setCreadas] = useState(0)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  useTituloPagina('Admin: pacientes')

  async function cargar(texto = '') {
    setCargando(true)
    setError('')
    try {
      const [listaMascotas, listaDuenos, listaVacunas] = await Promise.all([
        mascotaService.listarPacientes(texto),
        mascotaService.listarDuenos(),
        mascotaService.listarVacunasPorVencer(30),
      ])
      setMascotas(listaMascotas)
      setDuenos(listaDuenos)
      setVacunas(listaVacunas)
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  function buscar(e) {
    e.preventDefault()
    cargar(busqueda.trim())
  }

  async function crear(dto) {
    setGuardando(true)
    setMensaje('')
    setError('')
    try {
      const nueva = await mascotaService.crearMascota(dto)
      setMascotas((anteriores) => [...anteriores, nueva].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      setMensaje(`Se creó la ficha de ${nueva.nombre} (${nueva.duenoNombre}).`)
      setCreadas((anterior) => anterior + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setGuardando(false)
    }
  }

  async function editar(dto) {
    setGuardando(true)
    setMensaje('')
    setError('')
    try {
      const actualizada = await mascotaService.actualizarMascota(enEdicion.id, dto)
      setMascotas((anteriores) => anteriores.map((m) => (m.id === actualizada.id ? actualizada : m)))
      setMensaje(`Se actualizó la ficha de ${actualizada.nombre}.`)
      setEnEdicion(null)
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Fichas de pacientes</h1>

      <AvisoVacunas vacunas={vacunas} mostrarDueno/>
      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <Modal show={Boolean(enEdicion)} onHide={() => setEnEdicion(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Editar ficha</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {enEdicion && (
            <FormularioMascota
              key={enEdicion.id}
              mascota={enEdicion}
              guardando={guardando}
              onGuardar={editar}
              onCancelar={() => setEnEdicion(null)}/>
          )}
        </Modal.Body>
      </Modal>

      <Row className="g-4">
        <Col xs={12} lg={4}>
          <FormularioMascota key={`nueva-${creadas}`} duenos={duenos} guardando={guardando} onGuardar={crear}/>
          {duenos.length === 0 && !cargando && (
            <p className="small text-muted mt-2">
              Aún no hay dueños con mascotas o citas. El dueño puede registrarse y agregar su mascota desde su cuenta.
            </p>
          )}
        </Col>
        <Col xs={12} lg={8}>
          <form onSubmit={buscar} className="d-flex gap-2 mb-3" role="search">
            <label htmlFor="buscar-paciente" className="visually-hidden">Buscar paciente</label>
            <CampoTexto
              id="buscar-paciente"
              placeholder="Buscar por mascota o dueño"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}/>
            <Boton type="submit" texto="Buscar" variante="outline-primary"/>
          </form>
          {cargando ? (
            <p role="status">Cargando fichas...</p>
          ) : (
            <TablaMascotas
              mascotas={mascotas}
              onVerFicha={(m) => navegar(`/mascotas/${m.id}`)}
              onEditar={setEnEdicion}
              onAtender={(m) => navegar(`/admin/pacientes/${m.id}/atencion`)}/>
          )}
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}
