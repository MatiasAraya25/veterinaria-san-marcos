import axios from 'axios'

export const autenticacionApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_URL || 'http://localhost:8081/api',
  timeout: 10000,
})

export const clinicaApi = axios.create({
  baseURL: import.meta.env.VITE_CLINICA_URL || 'http://localhost:8082/api',
  timeout: 10000,
})

const CLAVE_TOKEN = 'vsm_token'

function leerTokenGuardado() {
  try {
    return sessionStorage.getItem(CLAVE_TOKEN)
  } catch {
    return null
  }
}

let token = leerTokenGuardado()
let alVencerSesion = null

export function guardarToken(nuevoToken) {
  token = nuevoToken
  try {
    if (nuevoToken) sessionStorage.setItem(CLAVE_TOKEN, nuevoToken)
    else sessionStorage.removeItem(CLAVE_TOKEN)
  } catch {
    token = nuevoToken
  }
}

export function hayTokenGuardado() {
  return token !== null
}

export function obtenerToken() {
  return token
}

export function avisarCuandoVenzaLaSesion(funcion) {
  alVencerSesion = funcion
}

for (const instancia of [autenticacionApi, clinicaApi]) {
  instancia.interceptors.request.use((configuracion) => {
    if (token) configuracion.headers.Authorization = `Bearer ${token}`
    return configuracion
  })

  instancia.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
      if (error.response?.status === 401 && token) {
        guardarToken(null)
        if (alVencerSesion) alVencerSesion()
      }
      return Promise.reject(error)
    }
  )
}

export function obtenerMensajeError(error) {
  if (error.response) {
    const datos = error.response.data
    if (datos && typeof datos.mensaje === 'string') {
      const campos = datos.campos ? Object.values(datos.campos).join('. ') : ''
      return datos.mensaje + (campos ? ': ' + campos : '')
    }
    return 'La API respondió con un error (' + error.response.status + ').'
  }
  if (error.code === 'ECONNABORTED') return 'La API tardó demasiado. Intenta de nuevo en unos segundos.'
  return 'No fue posible contactar la API. Revisa la conexión, su dirección y CORS.'
}
