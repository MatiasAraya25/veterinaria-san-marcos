import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioCategoria from './FormularioCategoria'

describe('FormularioCategoria', () => {

  it('no envía si el nombre es muy corto', async () => {
    const onGuardar = vi.fn()
    render(<FormularioCategoria onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'Pe')
    await userEvent.click(screen.getByRole('button', { name: 'Crear categoría' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('El nombre debe tener al menos 3 caracteres')).toBeInTheDocument()
  })

  it('avisa si el nombre ya existe, sin importar mayúsculas', async () => {
    const onGuardar = vi.fn()
    render(<FormularioCategoria nombresExistentes={['Vacunación']} onGuardar={onGuardar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), 'vacunación')
    await userEvent.click(screen.getByRole('button', { name: 'Crear categoría' }))

    expect(onGuardar).not.toHaveBeenCalled()
    expect(screen.getByText('Ya existe una categoría con ese nombre.')).toBeInTheDocument()
  })

  it('al editar permite conservar el mismo nombre y envía el DTO', async () => {
    const onGuardar = vi.fn()
    const categoria = { id: 2, nombre: 'Vacunación', descripcion: '', activa: true }
    render(<FormularioCategoria categoria={categoria} nombresExistentes={['Vacunación', 'Cirugía']} onGuardar={onGuardar}/>)

    await userEvent.click(screen.getByLabelText('Activa (visible en el catálogo)'))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(onGuardar).toHaveBeenCalledWith({ nombre: 'Vacunación', descripcion: '', activa: false })
  })
})
