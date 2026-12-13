import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import EtiquetaEstadoCita from '../components/atoms/EtiquetaEstadoCita';
import Boton from '../components/atoms/Boton';
import { useAutenticacion } from '../context/AutenticacionContext';
import { useCitas } from '../context/CitasContext';
import { useTituloPagina } from '../hooks/useTituloPagina';
import { obtenerComprobante } from '../services/citaService';
import { obtenerMensajeError } from '../services/api';
import { formatoCLP, formatoFecha } from '../utils/formato';

const MENSAJES = {
  pendiente: { clase: 'alert-info', titulo: 'Solicitud recibida', texto: 'La recepción revisará tu solicitud y la confirmará.' },
  confirmada: { clase: 'alert-success', titulo: '¡Cita confirmada!', texto: 'Te esperamos en el horario indicado.' },
  reprogramada: { clase: 'alert-warning', titulo: 'Te proponemos otro horario', texto: 'Revisa el nuevo horario. Si te acomoda, acéptalo para confirmar la cita.' },
  rechazada: { clase: 'alert-danger', titulo: 'Cita no agendada', texto: 'No pudimos agendar tu cita. Puedes solicitar otro horario.' },
  cancelada: { clase: 'alert-danger', titulo: 'Cita cancelada', texto: 'Esta cita fue cancelada. Puedes solicitar una nueva.' },
};

function CitaConfirmada() {
  const { id } = useParams();
  const { usuario, esPersonal } = useAutenticacion();
  const { aceptar } = useCitas();
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [recargas, setRecargas] = useState(0);

  useTituloPagina('Comprobante de cita');

  useEffect(() => {
    let activo = true;
    setCargando(true);
    obtenerComprobante(id)
      .then((respuesta) => { if (activo) setDatos(respuesta); })
      .catch((e) => { if (activo) setError(obtenerMensajeError(e)); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [id, recargas]);

  async function aceptarHorario() {
    setError('');
    try {
      await aceptar(datos.cita.id);
      setMensaje('Aceptaste el nuevo horario. Tu cita quedó confirmada.');
      setRecargas((anterior) => anterior + 1);
    } catch (e) {
      setError(obtenerMensajeError(e));
    }
  }

  if (cargando && !datos) {
    return <PlantillaPublica><p role="status">Cargando comprobante...</p></PlantillaPublica>;
  }

  if (!datos) {
    return (
      <PlantillaPublica>
        <div className="alert alert-warning">{error || 'No encontramos esa cita.'}</div>
        <Link to="/mis-citas" className="btn btn-primary">Ir a mis citas</Link>
      </PlantillaPublica>
    );
  }

  const { cita, especie, historial } = datos;
  const aviso = MENSAJES[cita.estado] ?? MENSAJES.pendiente;
  const sinAgendar = cita.estado === 'rechazada' || cita.estado === 'cancelada';
  const esDueno = usuario && usuario.id === cita.clienteId;

  return (
    <PlantillaPublica>
      <div className={`alert ${aviso.clase} no-imprimir`}>
        <h2 className="h4">{aviso.titulo}</h2>
        <p className="mb-0">{aviso.texto}</p>
      </div>
      {mensaje && <div className="alert alert-success no-imprimir" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger no-imprimir" role="alert">{error}</div>}

      <article className="card comprobante">
        <div className="card-body">
          <div className="d-flex justify-content-between flex-wrap gap-2 mb-3">
            <div>
              <h1 className="h3 mb-1">Comprobante de cita</h1>
              <p className="mb-0 text-muted">Veterinaria San Marcos · Av. Brasil 1050, Rancagua</p>
            </div>
            <div className="text-md-end">
              <p className="h5 mb-1">N° {cita.comprobante}</p>
              <p className="small text-muted mb-0">
                Emitido el {cita.creadaEn ? formatoFecha(cita.creadaEn.slice(0, 10)) : '—'}
              </p>
            </div>
          </div>

          <dl className="row">
            <dt className="col-sm-4">Dueño</dt>
            <dd className="col-sm-8">{cita.clienteNombre}</dd>
            <dt className="col-sm-4">Mascota</dt>
            <dd className="col-sm-8">{cita.mascota}{especie ? ` (${especie})` : ''}</dd>
            <dt className="col-sm-4">Servicio</dt>
            <dd className="col-sm-8">{cita.servicio}</dd>
            <dt className="col-sm-4">Motivo</dt>
            <dd className="col-sm-8">{cita.motivo || '—'}</dd>
            <dt className="col-sm-4">Fecha y hora</dt>
            <dd className="col-sm-8">{formatoFecha(cita.fecha)} a las {cita.hora}</dd>
            <dt className="col-sm-4">Total</dt>
            <dd className="col-sm-8 fw-semibold">{formatoCLP(cita.precio)}</dd>
            <dt className="col-sm-4">Estado</dt>
            <dd className="col-sm-8"><EtiquetaEstadoCita estado={cita.estado} /></dd>
          </dl>

          <h2 className="h5">Historial de la cita</h2>
          <div className="table-responsive">
            <table className="table table-sm align-middle">
              <thead>
                <tr>
                  <th scope="col">Registrado</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Horario</th>
                  <th scope="col">Detalle</th>
                </tr>
              </thead>
              <tbody>
                {historial.map((h, indice) => (
                  <tr key={indice}>
                    <td className="small">{h.registradoEn ? h.registradoEn.slice(0, 16).replace('T', ' ') : '—'}</td>
                    <td><EtiquetaEstadoCita estado={h.estado} /></td>
                    <td className="small">{h.fecha} {h.hora}</td>
                    <td className="small">{h.detalle} · {h.registradoPor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex gap-2 flex-wrap no-imprimir">
            <Boton texto="Imprimir" variante="outline-primary" onClick={() => window.print()} />
            {esDueno && cita.estado === 'reprogramada' && (
              <Boton texto="Aceptar horario" variante="success" onClick={aceptarHorario} />
            )}
            <Link to={esPersonal ? '/admin/citas' : '/mis-citas'} className="btn btn-outline-secondary">
              {esPersonal ? 'Volver a la agenda' : 'Volver a mis citas'}
            </Link>
            {sinAgendar && esDueno && (
              <Link to="/solicitar-cita" className="btn btn-primary">Solicitar otra cita</Link>
            )}
          </div>
        </div>
      </article>
    </PlantillaPublica>
  );
}

export default CitaConfirmada;
