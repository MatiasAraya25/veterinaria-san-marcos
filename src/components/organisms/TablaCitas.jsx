import FilaCita from '../molecules/FilaCita';

function TablaCitas({ citas = [], onConfirmar, onProponer, onCancelar, onVerComprobante, onVerFicha }) {
  return (
    <section aria-labelledby="titulo-tabla-citas">
      <h2 id="titulo-tabla-citas" className="h4 mb-3">Citas</h2>

      {citas.length === 0 ? (
        <div className="alert alert-info">No hay citas con esos filtros.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <caption className="visually-hidden">
              Agenda de citas con acciones para confirmar, reagendar o rechazar
            </caption>
            <thead className="table-dark">
              <tr>
                <th scope="col">Comprobante</th>
                <th scope="col">Dueño</th>
                <th scope="col">Mascota</th>
                <th scope="col">Servicio</th>
                <th scope="col">Fecha</th>
                <th scope="col">Hora</th>
                <th scope="col">Estado</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {citas.map((cita) => (
                <FilaCita
                  key={cita.id}
                  cita={cita}
                  mostrarAcciones
                  mostrarDueno
                  onConfirmar={onConfirmar}
                  onProponer={onProponer}
                  onCancelar={onCancelar}
                  onVerComprobante={onVerComprobante}
                  onVerFicha={onVerFicha}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TablaCitas;
