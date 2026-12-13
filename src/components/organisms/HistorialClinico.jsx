import EtiquetaVacuna from '../atoms/EtiquetaVacuna'
import { formatoFecha } from '../../utils/formato'
import { estadoVacuna, textoVencimiento } from '../../utils/vacunas'

function HistorialClinico({ atenciones = [], vacunas = [], hoy }) {
  return (
    <>
      <section className="mb-4" aria-labelledby="titulo-vacunas">
        <h2 id="titulo-vacunas" className="h4 mb-3">Vacunas</h2>
        {vacunas.length === 0 ? (
          <p className="text-muted">Aún no hay vacunas registradas.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead className="tabla-encabezado">
                <tr>
                  <th scope="col">Vacuna</th>
                  <th scope="col">Aplicada</th>
                  <th scope="col">Vence</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {vacunas.map((v) => (
                  <tr key={v.id}>
                    <td className="fw-semibold">{v.nombre}</td>
                    <td>{formatoFecha(v.fechaAplicacion)}</td>
                    <td>
                      {formatoFecha(v.fechaVencimiento)}
                      <div className="small text-muted">{textoVencimiento(v.diasParaVencer)}</div>
                    </td>
                    <td><EtiquetaVacuna estado={estadoVacuna(v.fechaVencimiento, hoy)}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="titulo-atenciones">
        <h2 id="titulo-atenciones" className="h4 mb-3">Historial clínico</h2>
        {atenciones.length === 0 ? (
          <p className="text-muted">Aún no hay atenciones registradas.</p>
        ) : (
          <div className="d-flex flex-column gap-3">
            {atenciones.map((a) => (
              <article key={a.id} className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between flex-wrap gap-2 mb-2">
                    <h3 className="h6 mb-0">{formatoFecha(a.fecha)} · {a.motivo}</h3>
                    <span className="small text-muted">Atendió: {a.registradaPor}</span>
                  </div>
                  <dl className="row mb-0 small">
                    <dt className="col-sm-3">Diagnóstico</dt>
                    <dd className="col-sm-9">{a.diagnostico}</dd>
                    {a.tratamiento && (
                      <>
                        <dt className="col-sm-3">Tratamiento</dt>
                        <dd className="col-sm-9">{a.tratamiento}</dd>
                      </>
                    )}
                    {a.medicamentos && (
                      <>
                        <dt className="col-sm-3">Medicamentos</dt>
                        <dd className="col-sm-9">{a.medicamentos}</dd>
                      </>
                    )}
                    {a.peso && (
                      <>
                        <dt className="col-sm-3">Peso</dt>
                        <dd className="col-sm-9">{a.peso} kg</dd>
                      </>
                    )}
                    {a.proximoControl && (
                      <>
                        <dt className="col-sm-3">Próximo control</dt>
                        <dd className="col-sm-9">{formatoFecha(a.proximoControl)}</dd>
                      </>
                    )}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default HistorialClinico
