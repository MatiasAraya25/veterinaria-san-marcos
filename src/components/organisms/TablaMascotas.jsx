import Boton from '../atoms/Boton'
import { formatoFecha } from '../../utils/formato'

function TablaMascotas({ mascotas, onVerFicha, onEditar, onAtender }) {
  if (mascotas.length === 0) {
    return <p className="text-muted">No hay fichas que coincidan con la búsqueda.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <caption className="visually-hidden">Fichas de pacientes con acciones</caption>
        <thead className="tabla-encabezado">
          <tr>
            <th scope="col">Mascota</th>
            <th scope="col">Especie</th>
            <th scope="col">Dueño</th>
            <th scope="col">Registro</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {mascotas.map((m) => (
            <tr key={m.id}>
              <td className="fw-semibold">{m.nombre}</td>
              <td>{m.especie}{m.raza ? ` · ${m.raza}` : ''}</td>
              <td>{m.duenoNombre}</td>
              <td className="small">{formatoFecha(m.fechaRegistro)}</td>
              <td>
                <span className={m.activa ? 'badge text-bg-success' : 'badge text-bg-secondary'}>
                  {m.activa ? 'Activa' : 'Inactiva'}
                </span>
              </td>
              <td>
                <div className="d-flex gap-2 flex-wrap">
                  <Boton texto="Ficha" variante="outline-primary" onClick={() => onVerFicha(m)}/>
                  <Boton texto="Editar" variante="outline-secondary" onClick={() => onEditar(m)}/>
                  {m.activa && <Boton texto="Atender" onClick={() => onAtender(m)}/>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaMascotas
