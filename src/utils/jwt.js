export function leerContenido(token) {
  try {
    const segmento = token.split('.')[1]
    const textoBase64 = segmento.replace(/-/g, '+').replace(/_/g, '/')
    const texto = decodeURIComponent(
      atob(textoBase64)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    )
    return JSON.parse(texto)
  } catch {
    return null
  }
}

export function segundosRestantes(token, ahoraEnMilisegundos = Date.now()) {
  const contenido = token ? leerContenido(token) : null
  if (!contenido || typeof contenido.exp !== 'number') return 0
  return Math.max(0, Math.floor(contenido.exp - ahoraEnMilisegundos / 1000))
}

export function milisegundosHastaRenovar(token, margenSegundos = 120, ahoraEnMilisegundos = Date.now()) {
  const restantes = segundosRestantes(token, ahoraEnMilisegundos)
  if (restantes === 0) return null
  return Math.max(0, (restantes - margenSegundos) * 1000)
}
