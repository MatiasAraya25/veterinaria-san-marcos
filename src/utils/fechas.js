function aISO(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

export function hoyISO() {
  return aISO(new Date())
}

export function sumarDias(fechaIso, dias) {
  const [anio, mes, dia] = fechaIso.split('-').map(Number)
  return aISO(new Date(anio, mes - 1, dia + dias))
}

export function diasEntre(desdeIso, hastaIso) {
  const [a1, m1, d1] = desdeIso.split('-').map(Number)
  const [a2, m2, d2] = hastaIso.split('-').map(Number)
  const milisegundos = new Date(a2, m2 - 1, d2) - new Date(a1, m1 - 1, d1)
  return Math.round(milisegundos / 86400000)
}
