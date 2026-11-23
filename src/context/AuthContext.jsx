import { createContext, useContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'
import { guardarToken, hayTokenGuardado, avisarCuandoVenzaLaSesion } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [sesionVencida, setSesionVencida] = useState(false)
  const [verificando, setVerificando] = useState(hayTokenGuardado)

  useEffect(() => {
    avisarCuandoVenzaLaSesion(() => {
      setUsuario(null)
      setSesionVencida(true)
    })
    return () => avisarCuandoVenzaLaSesion(null)
  }, [])

  useEffect(() => {
    if (!hayTokenGuardado()) return
    let activo = true
    authService.obtenerPerfil()
      .then((perfil) => {
        if (activo) setUsuario(perfil)
      })
      .catch(() => {
        if (activo) guardarToken(null)
      })
      .finally(() => {
        if (activo) setVerificando(false)
      })
    return () => {
      activo = false
    }
  }, [])

  async function iniciarSesion(dto) {
    const respuesta = await authService.iniciarSesion(dto)
    guardarToken(respuesta.token)
    setUsuario(respuesta.usuario)
    setSesionVencida(false)
    return respuesta.usuario
  }

  function registrarse(dto) {
    return authService.registrarse(dto)
  }

  function cerrarSesion() {
    guardarToken(null)
    setUsuario(null)
  }

  const rol = usuario ? usuario.rol : null
  const esAdmin = rol === 'ADMIN'
  const esPersonal = rol === 'ADMIN' || rol === 'RECEPCIONISTA'

  return (
    <AuthContext.Provider
      value={{ usuario, esAdmin, esPersonal, sesionVencida, verificando, iniciarSesion, registrarse, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth debe usarse dentro de un AuthProvider')
  return contexto
}
