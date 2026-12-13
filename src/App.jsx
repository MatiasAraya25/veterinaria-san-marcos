import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Servicios from './pages/Servicios'
import DetalleServicio from './pages/Detalle-de-servicio'
import Categorias from './pages/Categorias'
import SolicitarCita from './pages/Solicitar-cita'
import CitaConfirmada from './pages/Cita-confirmada-o-no-agendada'
import AdminCitas from './pages/Admin-citas'
import AdminServicios from './pages/AdminServicios'
import AdminCategorias from './pages/AdminCategorias'
import AdminUsuarios from './pages/AdminUsuarios'
import MisCitas from './pages/Mis-citas'
import InicioSesion from './pages/InicioSesion'
import Perfil from './pages/Perfil'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'
import Blog from './pages/Blog'
import DetalleBlog from './pages/DetalleBlog'
import RutaProtegida from './routes/RutaProtegida'
import { AutenticacionProvider } from './context/AutenticacionContext'
import { CitasProvider } from './context/CitasContext'
import { ServiciosProvider } from './context/ServiciosContext'
import { CategoriasProvider } from './context/CategoriasContext'

const PERSONAL = ['ADMIN', 'RECEPCIONISTA']

export default function App() {
  return (
    <BrowserRouter>
      <AutenticacionProvider>
        <CategoriasProvider>
          <ServiciosProvider>
            <CitasProvider>
              <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/servicios" element={<Servicios />} />
                <Route path="/servicios/:codigo" element={<DetalleServicio />} />
                <Route path="/categorias" element={<Categorias />} />
                <Route path="/categoria/:nombre" element={<Categorias />} />
                <Route path="/buscar/:texto" element={<Categorias />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<DetalleBlog />} />
                <Route path="/iniciar-sesion" element={<InicioSesion />} />

                <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
                <Route path="/solicitar-cita" element={<RutaProtegida><SolicitarCita /></RutaProtegida>} />
                <Route path="/solicitar-cita/:codigo" element={<RutaProtegida><SolicitarCita /></RutaProtegida>} />
                <Route path="/cita/:id" element={<RutaProtegida><CitaConfirmada /></RutaProtegida>} />
                <Route path="/mis-citas" element={<RutaProtegida><MisCitas /></RutaProtegida>} />

                <Route path="/admin/servicios" element={<RutaProtegida roles={['ADMIN']}><AdminServicios /></RutaProtegida>} />
                <Route path="/admin/categorias" element={<RutaProtegida roles={['ADMIN']}><AdminCategorias /></RutaProtegida>} />
                <Route path="/admin/citas" element={<RutaProtegida roles={PERSONAL}><AdminCitas /></RutaProtegida>} />
                <Route path="/admin/usuarios" element={<RutaProtegida roles={['ADMIN']}><AdminUsuarios /></RutaProtegida>} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </CitasProvider>
          </ServiciosProvider>
        </CategoriasProvider>
      </AutenticacionProvider>
    </BrowserRouter>
  )
}
