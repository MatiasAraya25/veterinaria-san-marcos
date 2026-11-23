import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioLogin from '../components/organisms/FormularioLogin'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import Icono from '../components/atoms/Icono'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useAuth } from '../context/AuthContext'
import { obtenerMensajeError } from '../services/api'

export default function Login() {
  const navigate = useNavigate()
  const { iniciarSesion, registrarse, sesionVencida } = useAuth()
  const [mensaje, setMensaje] = useState('')
  const [errorLogin, setErrorLogin] = useState('')
  const [errorRegistro, setErrorRegistro] = useState('')
  const [bienvenida, setBienvenida] = useState(null)

  useTituloPagina('Login y registro')

  async function alIngresar(dto) {
    setErrorLogin('')
    try {
      const usuario = await iniciarSesion(dto)
      const esPersonal = usuario.rol === 'ADMIN' || usuario.rol === 'RECEPCIONISTA'
      setBienvenida({ nombre: usuario.nombre, destino: esPersonal ? '/admin/citas' : '/servicios' })
    } catch (error) {
      setErrorLogin(obtenerMensajeError(error))
    }
  }

  useEffect(() => {
    if (!bienvenida) return
    const temporizador = setTimeout(() => navigate(bienvenida.destino), 1800)
    return () => clearTimeout(temporizador)
  }, [bienvenida, navigate])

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

      <h1 className="mb-4">Login y registro</h1>

      {sesionVencida && <div className="alert alert-warning">Tu sesión venció. Inicia sesión otra vez.</div>}
      {mensaje && <div className="alert alert-success">{mensaje}</div>}

      <Row className="g-4">
        <Col xs={12} md={6}>
          <div className="card shadow-sm h-100">
            <div className="card-body">
              {errorLogin && <div className="alert alert-danger">{errorLogin}</div>}
              <FormularioLogin onEnviar={alIngresar}/>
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
