import { describe, it, expect, beforeEach } from 'vitest'
import { guardarToken, hayTokenGuardado } from './api'

describe('token de sesión', () => {

  beforeEach(() => guardarToken(null))

  it('guarda el token en sessionStorage para que sobreviva a una recarga', () => {
    guardarToken('token-de-prueba')

    expect(sessionStorage.getItem('vsm_token')).toBe('token-de-prueba')
    expect(hayTokenGuardado()).toBe(true)
  })

  it('al cerrar sesión borra el token del navegador', () => {
    guardarToken('token-de-prueba')
    guardarToken(null)

    expect(sessionStorage.getItem('vsm_token')).toBeNull()
    expect(hayTokenGuardado()).toBe(false)
  })
})
