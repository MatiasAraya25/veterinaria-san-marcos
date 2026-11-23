import { clinicaApi } from './api'

export async function crearCita(dto) {
  const respuesta = await clinicaApi.post('/citas', dto)
  return respuesta.data
}

export async function listarMisCitas() {
  const respuesta = await clinicaApi.get('/citas/mias')
  return respuesta.data
}

export async function listarTodasLasCitas() {
  const respuesta = await clinicaApi.get('/citas')
  return respuesta.data
}

export async function obtenerCita(id) {
  const respuesta = await clinicaApi.get(`/citas/${id}`)
  return respuesta.data
}

export async function confirmarCita(id) {
  const respuesta = await clinicaApi.patch(`/citas/${id}/confirmar`)
  return respuesta.data
}

export async function rechazarCita(id) {
  const respuesta = await clinicaApi.patch(`/citas/${id}/rechazar`)
  return respuesta.data
}

export async function reprogramarCita(id, dto) {
  const respuesta = await clinicaApi.patch(`/citas/${id}/reprogramar`, dto)
  return respuesta.data
}

export async function cancelarCita(id) {
  const respuesta = await clinicaApi.patch(`/citas/${id}/cancelar`)
  return respuesta.data
}
