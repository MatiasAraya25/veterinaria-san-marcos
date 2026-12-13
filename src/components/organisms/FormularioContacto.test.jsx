import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormularioContacto from './FormularioContacto'

describe('FormularioContacto', () => {

  it('muestra un error por cada campo obligatorio vacío y no envía', async () => {
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar}/>)

    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(onEnviar).not.toHaveBeenCalled()
    expect(screen.getByText('Ingresa tu nombre')).toBeInTheDocument()
    expect(screen.getByText('Ingresa tu correo')).toBeInTheDocument()
    expect(screen.getByText('Indica el motivo del mensaje')).toBeInTheDocument()
    expect(screen.getByText('El mensaje debe tener al menos 10 caracteres')).toBeInTheDocument()
  })

  it('marca el campo con error para lectores de pantalla', async () => {
    render(<FormularioContacto onEnviar={vi.fn()}/>)

    await userEvent.type(screen.getByLabelText('Teléfono (opcional)'), '123')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    const telefono = screen.getByLabelText('Teléfono (opcional)')
    expect(telefono).toHaveAttribute('aria-invalid', 'true')
    expect(telefono).toHaveAttribute('autocomplete', 'tel')
    expect(screen.getByText('Ingresa un celular válido (ej. +56 9 1234 5678)')).toBeInTheDocument()
  })

  it('envía los datos limpios y vacía el formulario', async () => {
    const onEnviar = vi.fn()
    render(<FormularioContacto onEnviar={onEnviar}/>)

    await userEvent.type(screen.getByLabelText('Nombre'), ' Camila Rojas ')
    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'Camila@Correo.CL')
    await userEvent.type(screen.getByLabelText('Motivo'), 'Precios y convenios')
    await userEvent.type(screen.getByLabelText('Mensaje'), '¿Tienen convenio con empresas?')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }))

    expect(onEnviar).toHaveBeenCalledWith({
      nombre: 'Camila Rojas',
      email: 'camila@correo.cl',
      telefono: '',
      motivo: 'Precios y convenios',
      mensaje: '¿Tienen convenio con empresas?',
    })
    expect(screen.getByLabelText('Nombre')).toHaveValue('')
  })
})
