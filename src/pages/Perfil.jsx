import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioPerfil from '../components/organisms/FormularioPerfil'
import { useAutenticacion } from '../context/AutenticacionContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import { formatoFecha } from '../utils/formato'

const NOMBRES_ROL = { ADMIN: 'Administrador', RECEPCIONISTA: 'Recepcionista', CLIENTE: 'Dueño de mascota' }

export default function Perfil() {
  const { usuario, actualizarPerfil } = useAutenticacion()
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  useTituloPagina('Mi perfil')

  async function guardar(dto) {
    setGuardando(true)
    setMensaje('')
    setError('')
    try {
      await actualizarPerfil(dto)
      setMensaje('Tus datos se guardaron correctamente.')
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <PlantillaPublica>
      <h1 className="mb-4">Mi perfil</h1>
      <Row className="g-4">
        <Col xs={12} md={4}>
          <section className="card shadow-sm" aria-labelledby="titulo-cuenta">
            <div className="card-body">
              <h2 id="titulo-cuenta" className="h5">Mi cuenta</h2>
              <dl className="mb-0">
                <dt>Rol</dt>
                <dd>{NOMBRES_ROL[usuario.rol] || usuario.rol}</dd>
                <dt>Cliente desde</dt>
                <dd>{usuario.creadoEn ? formatoFecha(usuario.creadoEn.slice(0, 10)) : '—'}</dd>
              </dl>
              <p className="small text-muted mt-3 mb-0">
                El rol y el estado de la cuenta solo los puede cambiar un administrador.
              </p>
            </div>
          </section>
        </Col>
        <Col xs={12} md={8}>
          <section className="card shadow-sm" aria-labelledby="titulo-datos">
            <div className="card-body">
              <h2 id="titulo-datos" className="h5 mb-3">Datos personales</h2>
              {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
              {error && <div className="alert alert-danger" role="alert">{error}</div>}
              <FormularioPerfil key={usuario.id} usuario={usuario} guardando={guardando} onEnviar={guardar}/>
            </div>
          </section>
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
