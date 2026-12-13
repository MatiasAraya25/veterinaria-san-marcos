import { clinicaApi } from './api'

export async function obtenerReporteAtenciones(desde, hasta) {
  const respuesta = await clinicaApi.get('/reportes/atenciones', { params: { desde, hasta } })
  return respuesta.data
}

export async function obtenerReportePacientesNuevos(desde, hasta) {
  const respuesta = await clinicaApi.get('/reportes/pacientes-nuevos', { params: { desde, hasta } })
  return respuesta.data
}

export async function obtenerReporteCitas(desde, hasta) {
  const respuesta = await clinicaApi.get('/reportes/citas', { params: { desde, hasta } })
  return respuesta.data
}
