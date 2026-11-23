import { clinicaApi } from './api'

export async function listarServicios() {
  const respuesta = await clinicaApi.get('/servicios')
  return respuesta.data
}

export async function obtenerServicio(codigo) {
  const respuesta = await clinicaApi.get(`/servicios/${encodeURIComponent(codigo)}`)
  return respuesta.data
}

export async function crearServicio(dto) {
  const respuesta = await clinicaApi.post('/servicios', dto)
  return respuesta.data
}

export async function actualizarServicio(codigo, dto) {
  const respuesta = await clinicaApi.put(`/servicios/${encodeURIComponent(codigo)}`, dto)
  return respuesta.data
}

export async function eliminarServicio(codigo) {
  await clinicaApi.delete(`/servicios/${encodeURIComponent(codigo)}`)
}
