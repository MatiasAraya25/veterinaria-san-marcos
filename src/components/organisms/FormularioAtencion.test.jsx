import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioAtencion from './FormularioAtencion'

async function completarObligatorios() {
  await userEvent.type(screen.getByLabelText('Motivo de la consulta'), 'Control anual')
  await userEvent.type(screen.getByLabelText('Diagnóstico'), 'Paciente sano')
}

describe('FormularioAtencion', () => {

  it('exige el motivo y el diagnóstico', async () => {
    const onGuardar = vi.fn()
    render(<FormularioAtencion onGuardar={onGuardar}/>)

    await userEvent.click(screen.getByRole('button', { name: 'Guardar atención' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Ingresa el motivo de la atención')).toBeInTheDocument()
    expect(screen.getByText('Ingresa el diagnóstico')).toBeInTheDocument()
  })

  it('si se indica una vacuna pide la fecha de vencimiento', async () => {
    const onGuardar = vi.fn()
    render(<FormularioAtencion onGuardar={onGuardar}/>)

    await completarObligatorios()
    await userEvent.type(screen.getByLabelText('Vacuna'), 'Antirrábica')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar atención' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Indica una fecha de vencimiento futura para la vacuna')).toBeInTheDocument()
  })

  it('envía la atención con la vacuna y su vencimiento', async () => {
    const onGuardar = vi.fn()
    render(<FormularioAtencion onGuardar={onGuardar}/>)

    await completarObligatorios()
    await userEvent.type(screen.getByLabelText('Vacuna'), 'Antirrábica')
    fireEvent.change(screen.getByLabelText('Vence el'), { target: { value: '2030-01-01' } })
    await userEvent.click(screen.getByRole('button', { name: 'Guardar atención' }))

    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({
      citaId: null,
      motivo: 'Control anual',
      diagnostico: 'Paciente sano',
      peso: null,
      vacuna: 'Antirrábica',
      vencimientoVacuna: '2030-01-01',
    }))
  })
})
