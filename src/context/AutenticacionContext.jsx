import { createContext, useContext, useEffect, useState } from 'react'
import * as autenticacionService from '../services/autenticacionService'
import { guardarToken, hayTokenGuardado, obtenerToken, avisarCuandoVenzaLaSesion } from '../services/api'
import { milisegundosHastaRenovar } from '../utils/jwt'

const AutenticacionContext = createContext(null)

export function AutenticacionProvider({ children }) {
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
    autenticacionService.obtenerPerfil()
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

  useEffect(() => {
    if (!usuario) return
    const espera = milisegundosHastaRenovar(obtenerToken())
    if (espera === null) return
    const temporizador = setTimeout(() => {
      autenticacionService.renovarToken()
        .then((respuesta) => {
          guardarToken(respuesta.token)
          setUsuario(respuesta.usuario)
        })
        .catch(() => {})
    }, espera)
    return () => clearTimeout(temporizador)
  }, [usuario])

  async function iniciarSesion(dto) {
    const respuesta = await autenticacionService.iniciarSesion(dto)
    guardarToken(respuesta.token)
    setUsuario(respuesta.usuario)
    setSesionVencida(false)
    return respuesta.usuario
  }

  function registrarse(dto) {
    return autenticacionService.registrarse(dto)
  }

  async function actualizarPerfil(dto) {
    const actualizado = await autenticacionService.actualizarPerfil(dto)
    setUsuario(actualizado)
    return actualizado
  }

  function cerrarSesion() {
    guardarToken(null)
    setUsuario(null)
  }

  const rol = usuario ? usuario.rol : null
  const esAdmin = rol === 'ADMIN'
  const esPersonal = rol === 'ADMIN' || rol === 'RECEPCIONISTA'

  return (
    <AutenticacionContext.Provider
      value={{
        usuario, esAdmin, esPersonal, sesionVencida, verificando,
        iniciarSesion, registrarse, actualizarPerfil, cerrarSesion,
      }}>
      {children}
    </AutenticacionContext.Provider>
  )
}

export function useAutenticacion() {
  const contexto = useContext(AutenticacionContext)
  if (!contexto) throw new Error('useAutenticacion debe usarse dentro de un AutenticacionProvider')
  return contexto
}
