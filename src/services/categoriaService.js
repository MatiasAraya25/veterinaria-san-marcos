import { clinicaApi } from './api'

export async function listarCategorias(incluirInactivas = false) {
  const respuesta = await clinicaApi.get('/categorias', { params: incluirInactivas ? { todas: true } : {} })
  return respuesta.data
}

export async function crearCategoria(dto) {
  const respuesta = await clinicaApi.post('/categorias', dto)
  return respuesta.data
}

export async function actualizarCategoria(id, dto) {
  const respuesta = await clinicaApi.put(`/categorias/${id}`, dto)
  return respuesta.data
}

export async function eliminarCategoria(id) {
  await clinicaApi.delete(`/categorias/${id}`)
}
