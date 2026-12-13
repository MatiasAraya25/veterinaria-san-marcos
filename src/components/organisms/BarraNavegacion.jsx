import { useState } from 'react'
import { Navbar as BarraBootstrap, Container, Nav, NavDropdown } from 'react-bootstrap'
import Icono from '../atoms/Icono'
import BuscadorServicios from '../molecules/BuscadorServicios'

function BarraNavegacion(props) {
  const [busqueda, setBusqueda] = useState('')

  function ir(evento, ruta) {
    evento.preventDefault()
    props.onNavegar(ruta)
  }

  function buscar(texto) {
    if (texto.trim() === '') return
    props.onBuscar(texto.trim())
    setBusqueda('')
  }

  function salir(evento) {
    evento.preventDefault()
    props.onCerrarSesion()
  }

  return (
    <BarraBootstrap expand="lg" className="navbar-clinica mb-4">
      <Container>
        <BarraBootstrap.Brand href="/" onClick={(e) => ir(e, '/')}>
          <Icono simbolo="🐾" /> Veterinaria San Marcos
        </BarraBootstrap.Brand>
        <BarraBootstrap.Toggle aria-controls="navbar-principal" />
        <BarraBootstrap.Collapse id="navbar-principal">
          <Nav className="me-auto">
            <Nav.Link href="/" onClick={(e) => ir(e, '/')}>Inicio</Nav.Link>
            <Nav.Link href="/servicios" onClick={(e) => ir(e, '/servicios')}>Servicios</Nav.Link>

            <NavDropdown title="Categorías" id="menu-categorias">
              <NavDropdown.Item href="/categorias" onClick={(e) => ir(e, '/categorias')}>
                Todas las categorías
              </NavDropdown.Item>
              <NavDropdown.Divider />
              {props.categorias.map((c) => (
                <NavDropdown.Item key={c} href={`/categoria/${c}`} onClick={(e) => ir(e, `/categoria/${c}`)}>
                  {c}
                </NavDropdown.Item>
              ))}
            </NavDropdown>

            <NavDropdown title="La clínica" id="menu-clinica">
              <NavDropdown.Item href="/nosotros" onClick={(e) => ir(e, '/nosotros')}>Nosotros</NavDropdown.Item>
              <NavDropdown.Item href="/blog" onClick={(e) => ir(e, '/blog')}>Blog</NavDropdown.Item>
              <NavDropdown.Item href="/contacto" onClick={(e) => ir(e, '/contacto')}>Contacto y ubicación</NavDropdown.Item>
            </NavDropdown>

            {!props.esPersonal && (
              <>
                <Nav.Link href="/solicitar-cita" onClick={(e) => ir(e, '/solicitar-cita')}>Solicitar cita</Nav.Link>
                <Nav.Link href="/mis-citas" onClick={(e) => ir(e, '/mis-citas')}>Mis citas</Nav.Link>
                {props.usuario && (
                  <Nav.Link href="/mis-mascotas" onClick={(e) => ir(e, '/mis-mascotas')}>Mis mascotas</Nav.Link>
                )}
              </>
            )}

            {props.esPersonal && (
              <NavDropdown title="Administración" id="menu-admin">
                <NavDropdown.Item href="/admin" onClick={(e) => ir(e, '/admin')}>Resumen</NavDropdown.Item>
                <NavDropdown.Item href="/admin/citas" onClick={(e) => ir(e, '/admin/citas')}>Agenda de citas</NavDropdown.Item>
                <NavDropdown.Item href="/admin/pacientes" onClick={(e) => ir(e, '/admin/pacientes')}>Pacientes</NavDropdown.Item>
                {props.esAdmin && <NavDropdown.Divider />}
                {props.esAdmin && (
                  <>
                    <NavDropdown.Item href="/admin/servicios" onClick={(e) => ir(e, '/admin/servicios')}>
                      Servicios
                    </NavDropdown.Item>
                    <NavDropdown.Item href="/admin/categorias" onClick={(e) => ir(e, '/admin/categorias')}>
                      Categorías
                    </NavDropdown.Item>
                    <NavDropdown.Item href="/admin/usuarios" onClick={(e) => ir(e, '/admin/usuarios')}>
                      Usuarios
                    </NavDropdown.Item>
                    <NavDropdown.Item href="/admin/reportes" onClick={(e) => ir(e, '/admin/reportes')}>
                      Reportes
                    </NavDropdown.Item>
                  </>
                )}
              </NavDropdown>
            )}

            {props.usuario ? (
              <NavDropdown title={props.usuario.nombre} id="menu-usuario">
                <NavDropdown.Item href="/perfil" onClick={(e) => ir(e, '/perfil')}>Mi perfil</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="/" onClick={salir}>Cerrar sesión</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Nav.Link href="/iniciar-sesion" onClick={(e) => ir(e, '/iniciar-sesion')}>Iniciar sesión</Nav.Link>
            )}
          </Nav>

          <div className="mt-2 mt-lg-0">
            <BuscadorServicios
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onBuscar={buscar}
            />
          </div>
        </BarraBootstrap.Collapse>
      </Container>
    </BarraBootstrap>
  )
}

export default BarraNavegacion
