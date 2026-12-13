import { diasEntre } from './fechas'

export const DIAS_AVISO = 30

export function diasParaVencer(fechaVencimiento, hoy) {
  return diasEntre(hoy, fechaVencimiento)
}

export function estadoVacuna(fechaVencimiento, hoy, diasAviso = DIAS_AVISO) {
  const dias = diasParaVencer(fechaVencimiento, hoy)
  if (dias < 0) return 'vencida'
  if (dias <= diasAviso) return 'por-vencer'
  return 'vigente'
}

export function textoVencimiento(dias) {
  if (dias < 0) return `Venció hace ${Math.abs(dias)} día(s)`
  if (dias === 0) return 'Vence hoy'
  if (dias === 1) return 'Vence mañana'
  return `Vence en ${dias} días`
}
