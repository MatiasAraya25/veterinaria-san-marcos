import { createContext, useContext, useEffect, useState } from 'react'
import * as servicioService from '../services/servicioService'
import { obtenerMensajeError } from '../services/api'

const ServiciosContext = createContext(null)

export function ServiciosProvider({ children }) {
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  async function recargar() {
    setCargando(true)
    setError('')
    try {
      setServicios(await servicioService.listarServicios())
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    recargar()
  }, [])

  async function crear(dto) {
    const creado = await servicioService.crearServicio(dto)
    setServicios((anteriores) => [...anteriores, creado])
    return creado
  }

  async function actualizar(codigo, dto) {
    const actualizado = await servicioService.actualizarServicio(codigo, dto)
    setServicios((anteriores) => anteriores.map((s) => (s.codigo === codigo ? actualizado : s)))
    return actualizado
  }

  async function eliminar(codigo) {
    await servicioService.eliminarServicio(codigo)
    setServicios((anteriores) => anteriores.filter((s) => s.codigo !== codigo))
  }

  return (
    <ServiciosContext.Provider value={{ servicios, cargando, error, crear, actualizar, eliminar, recargar }}>
      {children}
    </ServiciosContext.Provider>
  )
}

export function useServicios() {
  const contexto = useContext(ServiciosContext)
  if (!contexto) throw new Error('useServicios debe usarse dentro de un ServiciosProvider')
  return contexto
}
