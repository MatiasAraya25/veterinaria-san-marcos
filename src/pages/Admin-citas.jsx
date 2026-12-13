import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import TablaCitas from '../components/organisms/TablaCitas';
import CampoTexto from '../components/atoms/CampoTexto';
import Selector from '../components/atoms/Selector';
import Boton from '../components/atoms/Boton';
import { useCitas } from '../context/CitasContext';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { obtenerMensajeError } from '../services/api';
import { listarCitasDeUsuario, obtenerHorasLibres } from '../services/citaService';
import { reprogramarSolicitudDto } from '../dto/cita.dto';
import { hoyISO } from '../utils/fechas';

function AdminCitas() {
  const navegar = useNavigate();
  const [parametros, setParametros] = useSearchParams();
  const usuarioId = parametros.get('usuarioId');
  const nombreUsuario = parametros.get('nombre');
  const { citas, cargando, error: errorLista, confirmar: confirmarCita, rechazar, reprogramar } = useCitas();

  const [historialUsuario, setHistorialUsuario] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState('todas');
  const [filtroFecha, setFiltroFecha] = useState('');
  const [filtroTexto, setFiltroTexto] = useState('');
  const [citaPropuesta, setCitaPropuesta] = useState(null);
  const [fechaPropuesta, setFechaPropuesta] = useState('');
  const [horaPropuesta, setHoraPropuesta] = useState('');
  const [horasLibres, setHorasLibres] = useState([]);
  const [errorModal, setErrorModal] = useState('');
  const [citaParaRechazar, setCitaParaRechazar] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  useTituloPagina('Agenda de citas');

  useEffect(() => {
    if (!usuarioId) {
      setHistorialUsuario(null);
      return;
    }
    let activo = true;
    listarCitasDeUsuario(usuarioId)
      .then((datos) => { if (activo) setHistorialUsuario(datos); })
      .catch((e) => { if (activo) setError(obtenerMensajeError(e)); });
    return () => { activo = false; };
  }, [usuarioId, citas]);

  useEffect(() => {
    if (!citaPropuesta || !fechaPropuesta) {
      setHorasLibres([]);
      return;
    }
    let activo = true;
    obtenerHorasLibres(fechaPropuesta, citaPropuesta.codigoServicio)
      .then((libres) => { if (activo) setHorasLibres(libres); })
      .catch((e) => { if (activo) setErrorModal(obtenerMensajeError(e)); });
    return () => { activo = false; };
  }, [citaPropuesta, fechaPropuesta]);

  async function ejecutar(accion, textoExito) {
    setMensaje('');
    setError('');
    try {
      await accion();
      setMensaje(textoExito);
      return true;
    } catch (e) {
      setError(obtenerMensajeError(e));
      return false;
    }
  }

  function confirmar(cita) {
    ejecutar(() => confirmarCita(cita.id), `Cita ${cita.comprobante || cita.id} de ${cita.mascota} confirmada.`);
  }

  function iniciarPropuesta(cita) {
    setCitaPropuesta(cita);
    setFechaPropuesta(cita.fecha >= hoyISO() ? cita.fecha : hoyISO());
    setHoraPropuesta('');
    setErrorModal('');
  }

  function cerrarPropuesta() {
    setCitaPropuesta(null);
    setFechaPropuesta('');
    setHoraPropuesta('');
    setErrorModal('');
  }

  async function guardarPropuesta(e) {
    e.preventDefault();
    if (!fechaPropuesta || !horaPropuesta) {
      setErrorModal('Selecciona la nueva fecha y una hora libre.');
      return;
    }
    setErrorModal('');
    try {
      await reprogramar(citaPropuesta.id, reprogramarSolicitudDto(fechaPropuesta, horaPropuesta));
      setMensaje(`Se propuso el ${fechaPropuesta} a las ${horaPropuesta} para la cita de ${citaPropuesta.mascota}.`);
      cerrarPropuesta();
    } catch (excepcion) {
      setErrorModal(obtenerMensajeError(excepcion));
    }
  }

  async function confirmarRechazo() {
    const cita = citaParaRechazar;
    setCitaParaRechazar(null);
    await ejecutar(() => rechazar(cita.id), `Solicitud ${cita.comprobante || cita.id} rechazada.`);
  }

  function verTodaLaAgenda() {
    setParametros({});
  }

  const base = historialUsuario ?? citas;
  const texto = filtroTexto.trim().toLowerCase();
  const visibles = base
    .filter((cita) => filtroEstado === 'todas' || cita.estado === filtroEstado)
    .filter((cita) => !filtroFecha || cita.fecha === filtroFecha)
    .filter((cita) => !texto
      || cita.mascota.toLowerCase().includes(texto)
      || (cita.clienteNombre || '').toLowerCase().includes(texto));
  const pendientes = citas.filter((c) => c.estado === 'pendiente').length;

  return (
    <PlantillaAdmin>
      <h1 className="mb-2">{usuarioId ? `Historial de citas de ${nombreUsuario || 'usuario'}` : 'Agenda de citas'}</h1>
      {usuarioId ? (
        <div className="mb-3">
          <Boton texto="Ver toda la agenda" variante="outline-secondary" onClick={verTodaLaAgenda} />
        </div>
      ) : (
        <p className="text-muted">{pendientes} solicitud(es) pendiente(s) de confirmar.</p>
      )}

      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {errorLista && <div className="alert alert-danger">{errorLista}</div>}

      <div className="row g-3 align-items-end mb-3">
        <div className="col-12 col-md-4">
          <label className="form-label" htmlFor="filtro-fecha">Fecha</label>
          <div className="d-flex gap-2">
            <CampoTexto
              id="filtro-fecha"
              type="date"
              value={filtroFecha}
              onChange={(e) => setFiltroFecha(e.target.value)}
            />
            <Boton texto="Hoy" variante="outline-secondary" onClick={() => setFiltroFecha(hoyISO())} />
          </div>
        </div>

        <div className="col-12 col-md-3">
          <label className="form-label" htmlFor="filtro-estado">Estado</label>
          <select
            id="filtro-estado"
            className="form-select"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="todas">Todos los estados</option>
            <option value="pendiente">Pendientes</option>
            <option value="confirmada">Confirmadas</option>
            <option value="reprogramada">Reagendadas</option>
            <option value="rechazada">Rechazadas</option>
            <option value="cancelada">Canceladas</option>
          </select>
        </div>

        <div className="col-12 col-md-3">
          <label className="form-label" htmlFor="filtro-texto">Mascota o dueño</label>
          <CampoTexto
            id="filtro-texto"
            placeholder="Buscar"
            value={filtroTexto}
            onChange={(e) => setFiltroTexto(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-2">
          <Boton
            texto="Limpiar"
            variante="outline-secondary"
            onClick={() => { setFiltroFecha(''); setFiltroEstado('todas'); setFiltroTexto(''); }}
          />
        </div>
      </div>

      <Modal show={Boolean(citaPropuesta)} onHide={cerrarPropuesta} centered>
        <form onSubmit={guardarPropuesta} noValidate>
          <Modal.Header closeButton>
            <Modal.Title>Reagendar cita</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>
              {citaPropuesta?.mascota} · {citaPropuesta?.servicio}<br />
              <span className="text-muted small">Horario actual: {citaPropuesta?.fecha} a las {citaPropuesta?.hora}</span>
            </p>
            {errorModal && <div className="alert alert-danger" role="alert">{errorModal}</div>}

            <div className="mb-3">
              <label className="form-label" htmlFor="fecha-propuesta">Nueva fecha</label>
              <CampoTexto
                id="fecha-propuesta"
                type="date"
                min={hoyISO()}
                value={fechaPropuesta}
                onChange={(e) => { setFechaPropuesta(e.target.value); setHoraPropuesta(''); }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="hora-propuesta">Nueva hora</label>
              <Selector
                id="hora-propuesta"
                value={horaPropuesta}
                placeholder={horasLibres.length === 0 ? 'No hay horas libres ese día' : 'Selecciona una hora libre'}
                opciones={horasLibres}
                onChange={(e) => setHoraPropuesta(e.target.value)}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Boton texto="Cancelar" variante="secondary" onClick={cerrarPropuesta} />
            <Boton texto="Proponer horario" type="submit" />
          </Modal.Footer>
        </form>
      </Modal>

      <Modal show={Boolean(citaParaRechazar)} onHide={() => setCitaParaRechazar(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Rechazar solicitud</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Rechazar la cita de {citaParaRechazar?.mascota} del {citaParaRechazar?.fecha} a las {citaParaRechazar?.hora}?
          El dueño verá la cita como no agendada.
        </Modal.Body>
        <Modal.Footer>
          <Boton texto="No, volver" variante="secondary" onClick={() => setCitaParaRechazar(null)} />
          <Boton texto="Sí, rechazar" variante="danger" onClick={confirmarRechazo} />
        </Modal.Footer>
      </Modal>

      {cargando ? (
        <p role="status">Cargando citas...</p>
      ) : (
        <TablaCitas
          citas={visibles}
          onConfirmar={confirmar}
          onProponer={iniciarPropuesta}
          onCancelar={setCitaParaRechazar}
          onVerComprobante={(cita) => navegar(`/cita/${cita.id}`)}
          onVerFicha={(cita) => navegar(`/mascotas/${cita.mascotaId}`)}
        />
      )}
    </PlantillaAdmin>
  );
}

export default AdminCitas;
