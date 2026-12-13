import Boton from '../atoms/Boton';
import EtiquetaEstadoCita from '../atoms/EtiquetaEstadoCita';

const ESTADOS_ACTIVOS = ['pendiente', 'confirmada', 'reprogramada'];

function FilaCita({
  cita,
  mostrarAcciones = false,
  mostrarDueno = false,
  onConfirmar,
  onProponer,
  onCancelar,
  onCancelarPropia,
  onVerComprobante,
  onVerFicha,
  onAceptar,
}) {
  const activa = ESTADOS_ACTIVOS.includes(cita.estado);

  return (
    <tr>
      <td>{cita.comprobante || cita.id}</td>
      {mostrarDueno && <td>{cita.clienteNombre}</td>}
      <td>{cita.mascota}</td>
      <td>{cita.servicio}</td>
      <td>{cita.fecha}</td>
      <td>{cita.hora}</td>

      <td>
        <EtiquetaEstadoCita estado={cita.estado} />
      </td>

      {mostrarAcciones && (
        <td>
          <div className="d-flex gap-2 flex-wrap">
            <Boton
              texto="Confirmar"
              variante="success"
              onClick={() => onConfirmar?.(cita)}
              disabled={cita.estado !== 'pendiente' && cita.estado !== 'reprogramada'}
            />

            <Boton
              texto="Reagendar"
              variante="warning"
              onClick={() => onProponer?.(cita)}
              disabled={!activa}
            />

            <Boton
              texto="Rechazar"
              variante="outline-danger"
              onClick={() => onCancelar?.(cita)}
              disabled={!activa}
            />

            {onVerFicha && cita.mascotaId && (
              <Boton texto="Ficha" variante="outline-secondary" onClick={() => onVerFicha(cita)} />
            )}

            {onVerComprobante && (
              <Boton texto="Comprobante" variante="outline-primary" onClick={() => onVerComprobante(cita)} />
            )}
          </div>
        </td>
      )}

      {onCancelarPropia && (
        <td>
          <div className="d-flex gap-2 flex-wrap">
            {onVerComprobante && (
              <Boton texto="Comprobante" variante="outline-primary" onClick={() => onVerComprobante(cita)} />
            )}
            {cita.estado === 'reprogramada' && onAceptar && (
              <Boton texto="Aceptar horario" variante="success" onClick={() => onAceptar(cita)} />
            )}
            {activa && (
              <Boton texto="Cancelar" variante="outline-danger" onClick={() => onCancelarPropia(cita)} />
            )}
          </div>
        </td>
      )}
    </tr>
  );
}

export default FilaCita;
