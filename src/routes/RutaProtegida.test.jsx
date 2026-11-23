import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import RutaProtegida from './RutaProtegida'
import { useAuth } from '../context/AuthContext'

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }))

function sesion(datos) {
  useAuth.mockReturnValue({ usuario: null, verificando: false, esAdmin: false, esPersonal: false, cerrarSesion: vi.fn(), ...datos })
}

function abrirPanelAdmin() {
  render(
    <MemoryRouter initialEntries={['/admin/servicios']}>
      <Routes>
        <Route path="/login" element={<p>Pantalla de login</p>} />
        <Route path="/admin/servicios" element={<RutaProtegida roles={['ADMIN']}><p>Panel de servicios</p></RutaProtegida>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('RutaProtegida', () => {

  it('manda al login si no hay sesión', () => {
    sesion({})
    abrirPanelAdmin()
    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })

  it('no muestra la página a un rol sin permiso', () => {
    sesion({ usuario: { id: 2, nombre: 'Ana', rol: 'CLIENTE' } })
    abrirPanelAdmin()
    expect(screen.getByText('No tienes permiso para ver esta página.')).toBeInTheDocument()
    expect(screen.queryByText('Panel de servicios')).not.toBeInTheDocument()
  })

  it('muestra la página si el rol está permitido', () => {
    sesion({ usuario: { id: 1, nombre: 'Admin', rol: 'ADMIN' }, esAdmin: true, esPersonal: true })
    abrirPanelAdmin()
    expect(screen.getByText('Panel de servicios')).toBeInTheDocument()
  })

  it('espera mientras se revisa el token guardado en vez de mandar al login', () => {
    sesion({ verificando: true })
    abrirPanelAdmin()
    expect(screen.getByText('Cargando sesión...')).toBeInTheDocument()
    expect(screen.queryByText('Pantalla de login')).not.toBeInTheDocument()
  })
})
