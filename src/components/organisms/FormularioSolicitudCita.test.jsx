import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioSolicitudCita from './FormularioSolicitudCita'

const servicios = [
  { codigo: 'SV001', nombre: 'Consulta general', precio: 15000 },
  { codigo: 'SV002', nombre: 'Consulta urgencia', precio: 25000 },
]

const mascotas = [
  { id: 3, nombre: 'Luna', especie: 'Perro', activa: true },
  { id: 4, nombre: 'Michi', especie: 'Gato', activa: true },
  { id: 5, nombre: 'Rocky', especie: 'Perro', activa: false },
]

describe('FormularioSolicitudCita', () => {

  it('no llama a onEnviar y muestra el error si falta la mascota', async () => {
    const onEnviar = vi.fn()
    render(<FormularioSolicitudCita servicios={servicios} mascotas={mascotas} onEnviar={onEnviar} />)

    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(onEnviar).not.toHaveBeenCalled()
    expect(screen.getByText('Selecciona una mascota')).toBeInTheDocument()
    expect(screen.getByText('Cuéntanos el motivo de la consulta')).toBeInTheDocument()
  })

  it('no ofrece las mascotas con la ficha inactiva', () => {
    render(<FormularioSolicitudCita servicios={servicios} mascotas={mascotas} onEnviar={vi.fn()} />)

    const selector = screen.getByLabelText('Mascota')

    expect(within(selector).queryByText('Rocky (Perro)')).not.toBeInTheDocument()
    expect(within(selector).getByText('Luna (Perro)')).toBeInTheDocument()
  })

  it('solo muestra las horas libres de la API y envía el DTO con la mascota y el motivo', async () => {
    const onEnviar = vi.fn()
    const obtenerHoras = vi.fn().mockResolvedValue(['10:00', '16:00'])
    render(
      <FormularioSolicitudCita servicios={servicios} mascotas={mascotas} obtenerHoras={obtenerHoras} onEnviar={onEnviar} />
    )

    await userEvent.selectOptions(screen.getByLabelText('Mascota'), '3')
    await userEvent.selectOptions(screen.getByLabelText('Servicio'), 'Consulta general')
    await userEvent.type(screen.getByLabelText('Motivo de la consulta'), 'Control anual')
    fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2030-01-15' } })

    await waitFor(() => expect(obtenerHoras).toHaveBeenCalledWith('2030-01-15', 'SV001'))
    const hora = screen.getByLabelText('Hora')
    await waitFor(() => expect(within(hora).getAllByRole('option')).toHaveLength(3))

    await userEvent.selectOptions(hora, '16:00')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(onEnviar).toHaveBeenCalledWith({
      mascotaId: 3, codigoServicio: 'SV001', fecha: '2030-01-15', hora: '16:00', motivo: 'Control anual',
    })
  })
})
