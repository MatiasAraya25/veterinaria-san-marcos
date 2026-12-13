import { describe, it, expect, vi, beforeEach } from 'vitest'
import { listarMisMascotas, crearMascota, obtenerHistorial, listarVacunasPorVencer } from './mascotaService'
import { clinicaApi } from './api'

vi.mock('./api', () => ({ clinicaApi: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

describe('mascotaService', () => {

  beforeEach(() => vi.clearAllMocks())

  it('pide las mascotas propias a /mascotas/mias', async () => {
    clinicaApi.get.mockResolvedValue({ data: [{ id: 3, nombre: 'Luna' }] })

    const mascotas = await listarMisMascotas()

    expect(clinicaApi.get).toHaveBeenCalledWith('/mascotas/mias')
    expect(mascotas).toHaveLength(1)
  })

  it('registra la mascota por POST y devuelve la creada con su id', async () => {
    const dto = { nombre: 'Luna', especie: 'Perro', raza: '', sexo: 'Hembra', fechaNacimiento: null, peso: 12.5, activa: true }
    clinicaApi.post.mockResolvedValue({ status: 201, data: { id: 9, duenoId: 1, ...dto } })

    const creada = await crearMascota(dto)

    expect(clinicaApi.post).toHaveBeenCalledWith('/mascotas', dto)
    expect(creada.id).toBe(9)
  })

  it('pide las vacunas por vencer con los días indicados', async () => {
    clinicaApi.get.mockResolvedValue({ data: [] })

    await listarVacunasPorVencer(15)

    expect(clinicaApi.get).toHaveBeenCalledWith('/vacunas/por-vencer', { params: { dias: 15 } })
  })

  it('propaga el 403 al pedir el historial de una mascota de otro dueño', async () => {
    const error403 = { response: { status: 403, data: { mensaje: 'No puedes ver la ficha de una mascota que no es tuya' } } }
    clinicaApi.get.mockRejectedValue(error403)

    await expect(obtenerHistorial(7)).rejects.toBe(error403)
    expect(clinicaApi.get).toHaveBeenCalledWith('/mascotas/7/historial')
  })
})
