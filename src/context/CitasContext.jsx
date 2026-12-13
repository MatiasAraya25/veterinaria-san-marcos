import { createContext, useContext, useEffect, useState } from 'react'
import * as citaService from '../services/citaService'
import { obtenerMensajeError } from '../services/api'
import { useAutenticacion } from './AutenticacionContext'

const CitasContext = createContext(null)

export function CitasProvider({ children }) {
  const { usuario, esPersonal } = useAutenticacion()
  const [citas, setCitas] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function recargar() {
    if (!usuario) {
      setCitas([])
      return
    }
    setCargando(true)
    setError('')
    try {
      setCitas(esPersonal ? await citaService.listarTodasLasCitas() : await citaService.listarMisCitas())
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    recargar()
  }, [usuario])

  function reemplazar(citaActualizada) {
    setCitas((anteriores) => anteriores.map((c) => (c.id === citaActualizada.id ? citaActualizada : c)))
    return citaActualizada
  }

  async function crear(dto) {
    const nueva = await citaService.crearCita(dto)
    setCitas((anteriores) => [...anteriores, nueva])
    return nueva
  }

  async function confirmar(id) {
    return reemplazar(await citaService.confirmarCita(id))
  }

  async function rechazar(id) {
    return reemplazar(await citaService.rechazarCita(id))
  }

  async function reprogramar(id, dto) {
    return reemplazar(await citaService.reprogramarCita(id, dto))
  }

  async function cancelar(id) {
    return reemplazar(await citaService.cancelarCita(id))
  }

  async function aceptar(id) {
    return reemplazar(await citaService.aceptarHorario(id))
  }

  return (
    <CitasContext.Provider
      value={{ citas, cargando, error, crear, confirmar, rechazar, reprogramar, cancelar, aceptar, recargar }}>
      {children}
    </CitasContext.Provider>
  )
}

export function useCitas() {
  const contexto = useContext(CitasContext)
  if (!contexto) throw new Error('useCitas debe usarse dentro de un CitasProvider')
  return contexto
}
