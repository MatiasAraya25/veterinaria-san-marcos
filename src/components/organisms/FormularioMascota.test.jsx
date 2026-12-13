import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioMascota from './FormularioMascota'

describe('FormularioMascota', () => {

  it('no envía si faltan la especie y el sexo', async () => {
    const onGuardar = vi.fn()
    render(<FormularioMascota onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Luna')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Selecciona la especie')).toBeInTheDocument()
    expect(screen.getByText('Selecciona el sexo')).toBeInTheDocument()
  })

  it('rechaza un peso fuera de rango', async () => {
    const onGuardar = vi.fn()
    render(<FormularioMascota onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Luna')
    await userEvent.selectOptions(screen.getByLabelText('Especie'), 'Perro')
    await userEvent.selectOptions(screen.getByLabelText('Sexo'), 'Hembra')
    await userEvent.type(screen.getByLabelText('Peso en kg (opcional)'), '0')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Ingresa un peso entre 0,1 y 150 kg')).toBeInTheDocument()
  })

  it('envía el DTO con el peso como número y sin dueño (lo pone el servidor)', async () => {
    const onGuardar = vi.fn()
    render(<FormularioMascota onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Luna')
    await userEvent.selectOptions(screen.getByLabelText('Especie'), 'Perro')
    await userEvent.selectOptions(screen.getByLabelText('Sexo'), 'Hembra')
    await userEvent.type(screen.getByLabelText('Peso en kg (opcional)'), '12.5')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))

    expect(onGuardar).toHaveBeenCalledWith({
      nombre: 'Luna', especie: 'Perro', raza: '', sexo: 'Hembra', fechaNacimiento: null, peso: 12.5, activa: true,
    })
  })

  it('en recepción exige elegir al dueño y lo incluye en el DTO', async () => {
    const onGuardar = vi.fn()
    const duenos = [{ id: 7, nombre: 'Ana Pérez' }]
    render(<FormularioMascota duenos={duenos} onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Toby')
    await userEvent.selectOptions(screen.getByLabelText('Especie'), 'Perro')
    await userEvent.selectOptions(screen.getByLabelText('Sexo'), 'Macho')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Selecciona el dueño de la mascota')).toBeInTheDocument()

    await userEvent.selectOptions(screen.getByLabelText('Dueño'), '7')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))

    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'Toby', duenoId: 7, duenoNombre: 'Ana Pérez' }))
  })
})
