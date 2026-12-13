import { autenticacionApi } from './api'

export async function iniciarSesion(dto) {
  const respuesta = await autenticacionApi.post('/auth/login', dto)
  return respuesta.data
}

export async function registrarse(dto) {
  const respuesta = await autenticacionApi.post('/auth/registro', dto)
  return respuesta.data
}

export async function obtenerPerfil() {
  const respuesta = await autenticacionApi.get('/auth/perfil')
  return respuesta.data
}

export async function actualizarPerfil(dto) {
  const respuesta = await autenticacionApi.put('/auth/perfil', dto)
  return respuesta.data
}

export async function renovarToken() {
  const respuesta = await autenticacionApi.post('/auth/renovar')
  return respuesta.data
}
