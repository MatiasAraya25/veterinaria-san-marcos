import { describe, it, expect } from 'vitest'
import { usuarioEdicionDto } from './usuario.dto'

describe('usuarioEdicionDto', () => {

  it('no manda la clave si quedó vacía, así el backend conserva la anterior', () => {
    const dto = usuarioEdicionDto({ nombre: ' Ana ', email: 'Ana@Correo.CL', clave: '', rol: 'RECEPCIONISTA', activo: true })

    expect(dto).toEqual({ nombre: 'Ana', email: 'ana@correo.cl', rol: 'RECEPCIONISTA', activo: true })
    expect('clave' in dto).toBe(false)
  })

  it('manda la clave nueva cuando se escribe una', () => {
    const dto = usuarioEdicionDto({ nombre: 'Ana', email: 'ana@correo.cl', clave: 'claveNueva1', rol: 'CLIENTE', activo: false })

    expect(dto.clave).toBe('claveNueva1')
    expect(dto.activo).toBe(false)
  })
})
