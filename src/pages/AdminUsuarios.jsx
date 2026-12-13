import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioUsuario from '../components/organisms/FormularioUsuario'
import TablaUsuarios from '../components/organisms/TablaUsuarios'
import Boton from '../components/atoms/Boton'
import { useAutenticacion } from '../context/AutenticacionContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import * as usuarioService from '../services/usuarioService'

export default function AdminUsuarios() {
  const navegar = useNavigate()
  const { usuario: yo } = useAutenticacion()
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [enEdicion, setEnEdicion] = useState(null)
  const [porDesactivar, setPorDesactivar] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardados, setGuardados] = useState(0)

  useTituloPagina('Admin: usuarios')

  async function cargar() {
    try {
      setUsuarios(await usuarioService.listarUsuarios())
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  async function guardar(dto) {
    setMensaje('')
    setError('')
    try {
      if (enEdicion) {
        await usuarioService.actualizarUsuario(enEdicion.id, dto)
        setMensaje(`Usuario "${dto.nombre}" actualizado.`)
        setEnEdicion(null)
      } else {
        await usuarioService.crearUsuario(dto)
        setMensaje(`Usuario "${dto.nombre}" creado como ${dto.rol}.`)
      }
      setGuardados((anterior) => anterior + 1)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  async function confirmarDesactivacion() {
    setMensaje('')
    setError('')
    try {
      await usuarioService.desactivarUsuario(porDesactivar.id)
      setMensaje(`La cuenta de "${porDesactivar.nombre}" quedó desactivada.`)
      await cargar()
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
    setPorDesactivar(null)
  }

  const claveFormulario = enEdicion ? `editar-${enEdicion.id}` : `nuevo-${guardados}`

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Administrar usuarios</h1>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {porDesactivar && (
        <div className="alert alert-warning">
          <p>
            ¿Desactivar la cuenta de "{porDesactivar.nombre}"? Ya no podrá iniciar sesión, pero sus datos se
            mantienen y se puede volver a activar editándola.
          </p>
          <div className="d-flex gap-2">
            <Boton texto="Sí, desactivar" variante="danger" onClick={confirmarDesactivacion} />
            <Boton texto="Cancelar" variante="secondary" onClick={() => setPorDesactivar(null)} />
          </div>
        </div>
      )}

      <Row className="g-4">
        <Col xs={12} lg={5}>
          <FormularioUsuario
            key={claveFormulario}
            usuario={enEdicion}
            esPropio={Boolean(enEdicion && yo && enEdicion.id === yo.id)}
            onGuardar={guardar}
            onCancelar={enEdicion ? () => setEnEdicion(null) : undefined}
          />
        </Col>
        <Col xs={12} lg={7}>
          {cargando ? (
            <p role="status">Cargando usuarios...</p>
          ) : (
            <TablaUsuarios
              usuarios={usuarios}
              idPropio={yo?.id}
              onEditar={setEnEdicion}
              onDesactivar={setPorDesactivar}
              onVerCitas={(u) => navegar(`/admin/citas?usuarioId=${u.id}&nombre=${encodeURIComponent(u.nombre)}`)}
            />
          )}
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}
