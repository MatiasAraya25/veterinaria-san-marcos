import { describe, it, expect, vi, beforeEach } from 'vitest';
import { crearCita, obtenerComprobante, obtenerHorasLibres, aceptarHorario } from './citaService';
import { clinicaApi } from './api';

vi.mock('./api', () => ({ clinicaApi: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }));

describe('citaService', () => {

  beforeEach(() => vi.clearAllMocks());

  it('crea la cita con la mascota y el motivo y devuelve su comprobante', async () => {
    const dto = { mascotaId: 3, codigoServicio: 'SV001', fecha: '2030-01-15', hora: '10:00', motivo: 'Control' };
    clinicaApi.post.mockResolvedValue({ status: 201, data: { id: 15, comprobante: 'VSM-000015', estado: 'pendiente' } });

    const cita = await crearCita(dto);

    expect(clinicaApi.post).toHaveBeenCalledWith('/citas', dto);
    expect(cita.comprobante).toBe('VSM-000015');
  });

  it('propaga el 409 cuando el horario ya está ocupado', async () => {
    const error409 = { response: { status: 409, data: { mensaje: 'Ese horario ya está ocupado. Elige otra fecha u hora' } } };
    clinicaApi.post.mockRejectedValue(error409);

    await expect(crearCita({ mascotaId: 3 })).rejects.toBe(error409);
  });

  it('pide el comprobante de la cita para poder abrirlo de nuevo', async () => {
    clinicaApi.get.mockResolvedValue({ data: { cita: { id: 15 }, historial: [] } });

    const comprobante = await obtenerComprobante(15);

    expect(clinicaApi.get).toHaveBeenCalledWith('/citas/15/comprobante');
    expect(comprobante.cita.id).toBe(15);
  });

  it('consulta las horas libres de un día para un servicio', async () => {
    clinicaApi.get.mockResolvedValue({ data: ['09:00', '11:00'] });

    const horas = await obtenerHorasLibres('2030-01-15', 'SV001');

    expect(clinicaApi.get).toHaveBeenCalledWith('/citas/disponibilidad', {
      params: { fecha: '2030-01-15', codigoServicio: 'SV001' },
    });
    expect(horas).toEqual(['09:00', '11:00']);
  });

  it('acepta el horario propuesto con PATCH', async () => {
    clinicaApi.patch.mockResolvedValue({ data: { id: 15, estado: 'confirmada' } });

    const cita = await aceptarHorario(15);

    expect(clinicaApi.patch).toHaveBeenCalledWith('/citas/15/aceptar');
    expect(cita.estado).toBe('confirmada');
  });
});
