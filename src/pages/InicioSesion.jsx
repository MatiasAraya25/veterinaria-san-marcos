import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioInicioSesion from '../components/organisms/FormularioInicioSesion'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import Icono from '../components/atoms/Icono'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useAutenticacion } from '../context/AutenticacionContext'
import { obtenerMensajeError } from '../services/api'

export default function InicioSesion() {
  const navegar = useNavigate()
  const { iniciarSesion, registrarse, sesionVencida } = useAutenticacion()
  const [mensaje, setMensaje] = useState('')
  const [errorSesion, setErrorSesion] = useState('')
  const [errorRegistro, setErrorRegistro] = useState('')
  const [bienvenida, setBienvenida] = useState(null)

  useTituloPagina('Ingreso y registro')

  async function alIngresar(dto) {
    setErrorSesion('')
    try {
      const usuario = await iniciarSesion(dto)
      const esPersonal = usuario.rol === 'ADMIN' || usuario.rol === 'RECEPCIONISTA'
      setBienvenida({ nombre: usuario.nombre, destino: esPersonal ? '/admin/citas' : '/servicios' })
    } catch (error) {
      setErrorSesion(obtenerMensajeError(error))
    }
  }

  useEffect(() => {
    if (!bienvenida) return
    const temporizador = setTimeout(() => navegar(bienvenida.destino), 1800)
    return () => clearTimeout(temporizador)
  }, [bienvenida, navegar])

  async function alRegistrar(dto) {
    setErrorRegistro('')
    setMensaje('')
    try {
      const creado = await registrarse(dto)
      setMensaje(`Cuenta creada para ${creado.nombre}. Ahora puedes iniciar sesión.`)
    } catch (error) {
      setErrorRegistro(obtenerMensajeError(error))
    }
  }

  return (
    <PlantillaPublica>
      {bienvenida && (
        <div className="bienvenida" role="status">
          <Icono simbolo="✅" clase="bienvenida-icono"/>
          <p className="bienvenida-texto">¡Bienvenido, {bienvenida.nombre}! 🐾</p>
        </div>
      )}

      <h1 className="mb-4">Ingreso y registro</h1>

      {sesionVencida && <div className="alert alert-warning">Tu sesión venció. Inicia sesión otra vez.</div>}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      <Row className="g-4">
        <Col xs={12} md={6}>
          <div className="card shadow-sm h-100">
            <div className="card-body">
              {errorSesion && <div className="alert alert-danger">{errorSesion}</div>}
              <FormularioInicioSesion onEnviar={alIngresar}/>
            </div>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="card shadow-sm h-100">
            <div className="card-body">
              {errorRegistro && <div className="alert alert-danger">{errorRegistro}</div>}
              <FormularioRegistro onEnviar={alRegistrar}/>
            </div>
          </div>
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
