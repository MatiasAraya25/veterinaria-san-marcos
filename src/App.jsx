import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Servicios from './pages/Servicios'
import DetalleServicio from './pages/Detalle-de-servicio'
import Categorias from './pages/Categorias'
import SolicitarCita from './pages/Solicitar-cita'
import CitaConfirmada from './pages/Cita-confirmada-o-no-agendada'
import AdminCitas from './pages/Admin-citas'
import AdminServicios from './pages/AdminServicios'
import AdminUsuarios from './pages/AdminUsuarios'
import MisCitas from './pages/Mis-citas'
import Login from './pages/Login'
import RutaProtegida from './routes/RutaProtegida'
import { AuthProvider } from './context/AuthContext'
import { CitasProvider } from './context/CitasContext'
import { ServiciosProvider } from './context/ServiciosContext'

const PERSONAL = ['ADMIN', 'RECEPCIONISTA']

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ServiciosProvider>
          <CitasProvider>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/servicios/:codigo" element={<DetalleServicio />} />
              <Route path="/categorias" element={<Categorias />} />
              <Route path="/categoria/:nombre" element={<Categorias />} />
              <Route path="/buscar/:texto" element={<Categorias />} />
              <Route path="/login" element={<Login />} />

              <Route path="/solicitar-cita" element={<RutaProtegida><SolicitarCita /></RutaProtegida>} />
              <Route path="/solicitar-cita/:codigo" element={<RutaProtegida><SolicitarCita /></RutaProtegida>} />
              <Route path="/cita/:id" element={<RutaProtegida><CitaConfirmada /></RutaProtegida>} />
              <Route path="/mis-citas" element={<RutaProtegida><MisCitas /></RutaProtegida>} />

              <Route path="/admin/servicios" element={<RutaProtegida roles={['ADMIN']}><AdminServicios /></RutaProtegida>} />
              <Route path="/admin/citas" element={<RutaProtegida roles={PERSONAL}><AdminCitas /></RutaProtegida>} />
              <Route path="/admin/usuarios" element={<RutaProtegida roles={['ADMIN']}><AdminUsuarios /></RutaProtegida>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </CitasProvider>
        </ServiciosProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
