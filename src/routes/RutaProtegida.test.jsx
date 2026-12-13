import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import RutaProtegida from './RutaProtegida'
import { useAutenticacion } from '../context/AutenticacionContext'

vi.mock('../context/AutenticacionContext', () => ({ useAutenticacion: vi.fn() }))
vi.mock('../context/CategoriasContext', () => ({ useCategorias: () => ({ activas: [] }) }))

function sesion(datos) {
  useAutenticacion.mockReturnValue({ usuario: null, verificando: false, esAdmin: false, esPersonal: false, cerrarSesion: vi.fn(), ...datos })
}

function abrirPanelAdmin() {
  render(
    <MemoryRouter initialEntries={['/admin/servicios']}>
      <Routes>
        <Route path="/iniciar-sesion" element={<p>Pantalla de inicio de sesión</p>} />
        <Route path="/admin/servicios" element={<RutaProtegida roles={['ADMIN']}><p>Panel de servicios</p></RutaProtegida>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('RutaProtegida', () => {

  it('manda a iniciar sesión si no hay sesión', () => {
    sesion({})
    abrirPanelAdmin()
    expect(screen.getByText('Pantalla de inicio de sesión')).toBeInTheDocument()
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

  it('espera mientras se revisa el token guardado en vez de mandar a iniciar sesión', () => {
    sesion({ verificando: true })
    abrirPanelAdmin()
    expect(screen.getByText('Cargando sesión...')).toBeInTheDocument()
    expect(screen.queryByText('Pantalla de inicio de sesión')).not.toBeInTheDocument()
  })
})
