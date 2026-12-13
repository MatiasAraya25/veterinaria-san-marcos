import { describe, it, expect } from 'vitest'
import { validarCorreo, validarTelefono, validarLargo } from './validaciones'

describe('validarCorreo', () => {

  it('rechaza un correo sin @', () => {
    expect(validarCorreo('ana.correo.cl')).toBe('Ingresa un correo válido (ej. nombre@correo.cl)')
  })
})

describe('validarTelefono', () => {

  it('acepta celulares chilenos con o sin +56 y con espacios', () => {
    expect(validarTelefono('+56 9 1234 5678')).toBe('')
    expect(validarTelefono('912345678')).toBe('')
  })

  it('rechaza un teléfono fijo o incompleto', () => {
    expect(validarTelefono('22223333')).toBe('Ingresa un celular válido (ej. +56 9 1234 5678)')
    expect(validarTelefono('+56 9 1234')).not.toBe('')
  })

  it('vacío solo es error cuando es obligatorio', () => {
    expect(validarTelefono('')).toBe('')
    expect(validarTelefono('', true)).toBe('Ingresa tu teléfono')
  })
})

describe('validarLargo', () => {

  it('controla el mínimo y el máximo sin contar espacios de los extremos', () => {
    expect(validarLargo('  ab  ', 3, 10, 'El nombre')).toBe('El nombre debe tener al menos 3 caracteres')
    expect(validarLargo('a'.repeat(11), 3, 10, 'El nombre')).toBe('El nombre puede tener hasta 10 caracteres')
    expect(validarLargo('Peluquería', 3, 30, 'El nombre')).toBe('')
  })
})
