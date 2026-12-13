import Boton from '../atoms/Boton'

const NOMBRE_ROL = { CLIENTE: 'Cliente', RECEPCIONISTA: 'Recepcionista', ADMIN: 'Administrador' }

function TablaUsuarios(props) {
  if (props.usuarios.length === 0) {
    return <p className="text-muted">No hay usuarios registrados.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="tabla-encabezado">
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Correo</th>
            <th scope="col">Rol</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {props.usuarios.map((u) => (
            <tr key={u.id}>
              <td>
                {u.nombre}
                {u.id === props.idPropio && <span className="text-muted"> (tú)</span>}
              </td>
              <td>{u.email}</td>
              <td>{NOMBRE_ROL[u.rol] ?? u.rol}</td>
              <td>
                <span className={`badge ${u.activo ? 'bg-success' : 'bg-secondary'}`}>
                  {u.activo ? 'Activa' : 'Desactivada'}
                </span>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Boton texto="Editar" variante="outline-primary" onClick={() => props.onEditar(u)} />
                  {u.rol === 'CLIENTE' && props.onVerCitas && (
                    <Boton texto="Citas" variante="outline-secondary" onClick={() => props.onVerCitas(u)} />
                  )}
                  {u.activo && u.id !== props.idPropio && (
                    <Boton texto="Desactivar" variante="outline-danger" onClick={() => props.onDesactivar(u)} />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaUsuarios
