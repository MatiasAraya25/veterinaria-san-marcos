import { authApi } from './api'

export async function iniciarSesion(dto) {
  const respuesta = await authApi.post('/auth/login', dto)
  return respuesta.data
}

export async function registrarse(dto) {
  const respuesta = await authApi.post('/auth/register', dto)
  return respuesta.data
}

export async function obtenerPerfil() {
  const respuesta = await authApi.get('/auth/me')
  return respuesta.data
}
