import { describe, it, expect, vi, beforeEach } from 'vitest'
import { listarCategorias, crearCategoria, eliminarCategoria } from './categoriaService'
import { clinicaApi } from './api'

vi.mock('./api', () => ({ clinicaApi: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

describe('categoriaService', () => {

  beforeEach(() => vi.clearAllMocks())

  it('pide solo las activas por defecto y todas cuando se indica', async () => {
    clinicaApi.get.mockResolvedValue({ data: [] })

    await listarCategorias()
    await listarCategorias(true)

    expect(clinicaApi.get).toHaveBeenNthCalledWith(1, '/categorias', { params: {} })
    expect(clinicaApi.get).toHaveBeenNthCalledWith(2, '/categorias', { params: { todas: true } })
  })

  it('envía el DTO por POST y devuelve la categoría creada con su id', async () => {
    const dto = { nombre: 'Peluquería', descripcion: 'Baño y corte', activa: true }
    clinicaApi.post.mockResolvedValue({ status: 201, data: { id: 7, ...dto, cantidadServicios: 0 } })

    const creada = await crearCategoria(dto)

    expect(clinicaApi.post).toHaveBeenCalledWith('/categorias', dto)
    expect(creada.id).toBe(7)
  })

  it('propaga el 409 cuando la categoría tiene servicios', async () => {
    const error409 = { response: { status: 409, data: { mensaje: 'No se puede eliminar Consultas' } } }
    clinicaApi.delete.mockRejectedValue(error409)

    await expect(eliminarCategoria(1)).rejects.toBe(error409)
    expect(clinicaApi.delete).toHaveBeenCalledWith('/categorias/1')
  })
})
