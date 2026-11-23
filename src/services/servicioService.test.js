import { describe, it, expect, vi } from 'vitest'
import { crearServicio } from './servicioService'
import { clinicaApi } from './api'

vi.mock('./api', () => ({ clinicaApi: { post: vi.fn() } }))

describe('servicioService', () => {

  it('envía el DTO por POST a /servicios y devuelve el servicio creado', async () => {
    const dto = {
      codigo: 'OT010',
      categoria: 'Otros',
      nombre: 'Baño medicado',
      especie: 'Perro',
      duracion: '40 min',
      precio: 20000,
      observaciones: '',
    }
    clinicaApi.post.mockResolvedValue({ status: 201, data: dto })

    const creado = await crearServicio(dto)

    expect(clinicaApi.post).toHaveBeenCalledWith('/servicios', dto)
    expect(creado.nombre).toBe('Baño medicado')
  })
})
