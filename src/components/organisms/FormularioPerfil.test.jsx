import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioPerfil from './FormularioPerfil'

const ana = { id: 1, nombre: 'Ana Pérez', email: 'ana@correo.cl', rol: 'CLIENTE', telefono: null, direccion: null }

describe('FormularioPerfil', () => {

  it('carga los datos del usuario y el correo no se puede editar', () => {
    render(<FormularioPerfil usuario={ana} onEnviar={vi.fn()}/>)

    expect(screen.getByLabelText('Nombre completo')).toHaveValue('Ana Pérez')
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('readonly')
  })

  it('rechaza un teléfono inválido sin llamar a la API', async () => {
    const onEnviar = vi.fn()
    render(<FormularioPerfil usuario={ana} onEnviar={onEnviar}/>)

    await userEvent.type(screen.getByLabelText('Teléfono celular (opcional)'), '22223333')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(onEnviar).not.toHaveBeenCalled()
    expect(screen.getByText('Ingresa un celular válido (ej. +56 9 1234 5678)')).toBeInTheDocument()
  })

  it('envía solo nombre, teléfono y dirección (nunca el rol)', async () => {
    const onEnviar = vi.fn()
    render(<FormularioPerfil usuario={ana} onEnviar={onEnviar}/>)

    await userEvent.type(screen.getByLabelText('Teléfono celular (opcional)'), '+56 9 1234 5678')
    await userEvent.type(screen.getByLabelText('Dirección (opcional)'), 'Av. Brasil 1234')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(onEnviar).toHaveBeenCalledWith({ nombre: 'Ana Pérez', telefono: '+56 9 1234 5678', direccion: 'Av. Brasil 1234' })
    expect(onEnviar.mock.calls[0][0]).not.toHaveProperty('rol')
  })
})
