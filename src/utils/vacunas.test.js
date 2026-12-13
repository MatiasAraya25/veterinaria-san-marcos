import { describe, it, expect } from 'vitest'
import { estadoVacuna, diasParaVencer, textoVencimiento } from './vacunas'
import { sumarDias } from './fechas'

const HOY = '2026-12-13'

describe('vacunas', () => {

  it('calcula los días que faltan para el vencimiento', () => {
    expect(diasParaVencer('2026-12-20', HOY)).toBe(7)
    expect(diasParaVencer('2027-01-12', HOY)).toBe(30)
  })

  it('una vacuna que vence dentro de 30 días está por vencer, incluido el día 30', () => {
    expect(estadoVacuna('2026-12-20', HOY)).toBe('por-vencer')
    expect(estadoVacuna(sumarDias(HOY, 30), HOY)).toBe('por-vencer')
    expect(estadoVacuna(sumarDias(HOY, 31), HOY)).toBe('vigente')
  })

  it('una vacuna con fecha pasada está vencida', () => {
    expect(estadoVacuna('2026-12-12', HOY)).toBe('vencida')
  })

  it('muestra un texto claro según los días restantes', () => {
    expect(textoVencimiento(0)).toBe('Vence hoy')
    expect(textoVencimiento(1)).toBe('Vence mañana')
    expect(textoVencimiento(12)).toBe('Vence en 12 días')
    expect(textoVencimiento(-2)).toBe('Venció hace 2 día(s)')
  })

  it('suma días cambiando de mes y de año', () => {
    expect(sumarDias('2026-12-30', 3)).toBe('2027-01-02')
  })
})
