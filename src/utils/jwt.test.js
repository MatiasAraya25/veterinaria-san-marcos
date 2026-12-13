import { describe, it, expect } from 'vitest'
import { leerContenido, segundosRestantes, milisegundosHastaRenovar } from './jwt'

function crearToken(contenido) {
  const codificar = (objeto) => btoa(JSON.stringify(objeto)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  return `${codificar({ alg: 'HS256' })}.${codificar(contenido)}.firma`
}

describe('jwt', () => {
  const ahora = 1_800_000_000_000
  const enUnaHora = ahora / 1000 + 3600

  it('lee el contenido del token, incluido el rol', () => {
    expect(leerContenido(crearToken({ sub: '1', rol: 'ADMIN', exp: enUnaHora }))).toMatchObject({ sub: '1', rol: 'ADMIN' })
  })

  it('devuelve null si el token está malformado', () => {
    expect(leerContenido('no-es-un-token')).toBeNull()
  })

  it('calcula los segundos que le quedan al token y nunca da negativo', () => {
    expect(segundosRestantes(crearToken({ exp: enUnaHora }), ahora)).toBe(3600)
    expect(segundosRestantes(crearToken({ exp: ahora / 1000 - 10 }), ahora)).toBe(0)
  })

  it('programa la renovación 2 minutos antes de que venza', () => {
    expect(milisegundosHastaRenovar(crearToken({ exp: enUnaHora }), 120, ahora)).toBe(3480 * 1000)
  })

  it('no programa renovación si el token ya venció', () => {
    expect(milisegundosHastaRenovar(crearToken({ exp: ahora / 1000 - 1 }), 120, ahora)).toBeNull()
  })
})
