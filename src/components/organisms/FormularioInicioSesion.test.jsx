import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioInicioSesion from './FormularioInicioSesion'

describe('FormularioInicioSesion', () => {

  it('no llama a onEnviar y muestra los errores si los campos están vacíos', async () => {
    const onEnviar = vi.fn()
    render(<FormularioInicioSesion onEnviar={onEnviar}/>)

    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(onEnviar).not.toHaveBeenCalled()
    expect(screen.getByText('Ingresa tu correo')).toBeInTheDocument()
    expect(screen.getByText('La contraseña debe tener al menos 8 caracteres')).toBeInTheDocument()
  })

  it('llama a onEnviar con el DTO de inicio de sesión (correo en minúsculas y clave) cuando todo es válido', async () => {
    const onEnviar = vi.fn()
    render(<FormularioInicioSesion onEnviar={onEnviar}/>)

    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'Ana@Correo.cl')
    await userEvent.type(screen.getByLabelText('Contraseña'), '12345678')
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(onEnviar).toHaveBeenCalledWith({ email: 'ana@correo.cl', clave: '12345678' })
  })
})
