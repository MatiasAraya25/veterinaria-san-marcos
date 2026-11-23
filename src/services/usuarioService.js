import { authApi } from './api'

export async function listarUsuarios() {
  const respuesta = await authApi.get('/usuarios')
  return respuesta.data
}

export async function crearUsuario(dto) {
  const respuesta = await authApi.post('/usuarios', dto)
  return respuesta.data
}

export async function actualizarUsuario(id, dto) {
  const respuesta = await authApi.put(`/usuarios/${id}`, dto)
  return respuesta.data
}

export async function desactivarUsuario(id) {
  await authApi.delete(`/usuarios/${id}`)
}
