import { createContext, useContext, useEffect, useState } from 'react'
import * as categoriaService from '../services/categoriaService'
import { obtenerMensajeError } from '../services/api'

const CategoriasContext = createContext(null)

export function CategoriasProvider({ children }) {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  async function recargar() {
    setCargando(true)
    setError('')
    try {
      setCategorias(await categoriaService.listarCategorias(true))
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
    const creada = await categoriaService.crearCategoria(dto)
    setCategorias((anteriores) => [...anteriores, creada].sort((a, b) => a.nombre.localeCompare(b.nombre)))
    return creada
  }

  async function actualizar(id, dto) {
    const actualizada = await categoriaService.actualizarCategoria(id, dto)
    setCategorias((anteriores) => anteriores.map((c) => (c.id === id ? actualizada : c)))
    return actualizada
  }

  async function eliminar(id) {
    await categoriaService.eliminarCategoria(id)
    setCategorias((anteriores) => anteriores.filter((c) => c.id !== id))
  }

  const activas = categorias.filter((c) => c.activa)

  return (
    <CategoriasContext.Provider value={{ categorias, activas, cargando, error, crear, actualizar, eliminar, recargar }}>
      {children}
    </CategoriasContext.Provider>
  )
}

export function useCategorias() {
  const contexto = useContext(CategoriasContext)
  if (!contexto) throw new Error('useCategorias debe usarse dentro de un CategoriasProvider')
  return contexto
}
