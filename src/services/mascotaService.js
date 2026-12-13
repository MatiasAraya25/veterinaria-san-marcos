import { clinicaApi } from './api'

export async function listarMisMascotas() {
  const respuesta = await clinicaApi.get('/mascotas/mias')
  return respuesta.data
}

export async function listarPacientes(texto = '') {
  const respuesta = await clinicaApi.get('/mascotas', { params: texto ? { texto } : {} })
  return respuesta.data
}

export async function listarDuenos() {
  const respuesta = await clinicaApi.get('/mascotas/duenos')
  return respuesta.data
}

export async function crearMascota(dto) {
  const respuesta = await clinicaApi.post('/mascotas', dto)
  return respuesta.data
}

export async function actualizarMascota(id, dto) {
  const respuesta = await clinicaApi.put(`/mascotas/${id}`, dto)
  return respuesta.data
}

export async function obtenerHistorial(id) {
  const respuesta = await clinicaApi.get(`/mascotas/${id}/historial`)
  return respuesta.data
}

export async function registrarAtencion(id, dto) {
  const respuesta = await clinicaApi.post(`/mascotas/${id}/atenciones`, dto)
  return respuesta.data
}

export async function listarVacunasPorVencer(dias = 30) {
  const respuesta = await clinicaApi.get('/vacunas/por-vencer', { params: { dias } })
  return respuesta.data
}
