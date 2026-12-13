import { autenticacionApi } from './api'

export async function listarUsuarios() {
  const respuesta = await autenticacionApi.get('/usuarios')
  return respuesta.data
}

export async function crearUsuario(dto) {
  const respuesta = await autenticacionApi.post('/usuarios', dto)
  return respuesta.data
}

export async function actualizarUsuario(id, dto) {
  const respuesta = await autenticacionApi.put(`/usuarios/${id}`, dto)
  return respuesta.data
}

export async function obtenerResumenUsuarios() {
  const respuesta = await autenticacionApi.get('/usuarios/resumen')
  return respuesta.data
}

export async function desactivarUsuario(id) {
  await autenticacionApi.delete(`/usuarios/${id}`)
}
