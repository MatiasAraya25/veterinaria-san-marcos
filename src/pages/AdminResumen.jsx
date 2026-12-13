import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col } from 'react-bootstrap';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import TarjetaDiasCriticos from '../components/organisms/TarjetaDiasCriticos';
import { useAutenticacion } from '../context/AutenticacionContext';
import { useCitas } from '../context/CitasContext';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { obtenerMensajeError } from '../services/api';
import { listarDiasCriticos } from '../services/citaService';
import { listarVacunasPorVencer } from '../services/mascotaService';
import { obtenerResumenUsuarios } from '../services/usuarioService';
import { hoyISO } from '../utils/fechas';

const NOMBRES_ROL = { ADMIN: 'Administradores', RECEPCIONISTA: 'Recepcionistas', CLIENTE: 'Dueños de mascotas' };

function Indicador({ titulo, valor, enlace, textoEnlace }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <p className="text-muted mb-1">{titulo}</p>
        <p className="display-6 fw-semibold mb-2">{valor}</p>
        {enlace && <Link to={enlace} className="mt-auto small">{textoEnlace}</Link>}
      </div>
    </div>
  );
}

function AdminResumen() {
  const { esAdmin } = useAutenticacion();
  const { citas } = useCitas();
  const [dias, setDias] = useState([]);
  const [vacunas, setVacunas] = useState([]);
  const [usuarios, setUsuarios] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useTituloPagina('Admin: resumen');

  useEffect(() => {
    let activo = true;
    Promise.all([
      listarDiasCriticos(),
      listarVacunasPorVencer(30),
      esAdmin ? obtenerResumenUsuarios() : Promise.resolve(null),
    ])
      .then(([listaDias, listaVacunas, resumenUsuarios]) => {
        if (!activo) return;
        setDias(listaDias);
        setVacunas(listaVacunas);
        setUsuarios(resumenUsuarios);
      })
      .catch((e) => { if (activo) setError(obtenerMensajeError(e)); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [esAdmin]);

  const hoy = hoyISO();
  const pendientes = citas.filter((c) => c.estado === 'pendiente').length;
  const deHoy = citas.filter((c) => c.fecha === hoy && ['pendiente', 'confirmada', 'reprogramada'].includes(c.estado)).length;

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Resumen</h1>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <Row xs={1} sm={2} lg={4} className="g-3 mb-4">
        <Col><Indicador titulo="Solicitudes pendientes" valor={pendientes} enlace="/admin/citas" textoEnlace="Ir a la agenda" /></Col>
        <Col><Indicador titulo="Citas para hoy" valor={deHoy} enlace="/admin/citas" textoEnlace="Ver agenda" /></Col>
        <Col><Indicador titulo="Vacunas por vencer (30 días)" valor={cargando ? '…' : vacunas.length} enlace="/admin/pacientes" textoEnlace="Ver pacientes" /></Col>
        <Col><Indicador titulo="Días críticos esta semana" valor={cargando ? '…' : dias.filter((d) => d.critico).length} /></Col>
      </Row>

      <Row className="g-4">
        <Col xs={12} lg={6}>
          <TarjetaDiasCriticos dias={dias} cargando={cargando} />
        </Col>
        {esAdmin && (
          <Col xs={12} lg={6}>
            <section className="card h-100 shadow-sm" aria-labelledby="titulo-usuarios">
              <div className="card-body">
                <h2 id="titulo-usuarios" className="h5">Usuarios activos por rol</h2>
                {!usuarios ? (
                  <p role="status">Cargando...</p>
                ) : (
                  <ul className="list-group mb-3">
                    {Object.keys(NOMBRES_ROL).map((rol) => (
                      <li key={rol} className="list-group-item d-flex justify-content-between">
                        <span>{NOMBRES_ROL[rol]}</span>
                        <span className="fw-semibold">{usuarios[rol] ?? 0}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="d-flex gap-2 flex-wrap">
                  <Link to="/admin/usuarios" className="btn btn-outline-primary">Usuarios</Link>
                  <Link to="/admin/reportes" className="btn btn-outline-primary">Reportes</Link>
                </div>
              </div>
            </section>
          </Col>
        )}
      </Row>
    </PlantillaAdmin>
  );
}

export default AdminResumen;
