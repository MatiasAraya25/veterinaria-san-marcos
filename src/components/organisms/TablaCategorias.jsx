import Boton from '../atoms/Boton'

function TablaCategorias({ categorias, onEditar, onEliminar }) {
  if (categorias.length === 0) {
    return <p className="text-muted">No hay categorías registradas.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="tabla-encabezado">
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Descripción</th>
            <th scope="col">Servicios</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((c) => (
            <tr key={c.id}>
              <td className="fw-semibold">{c.nombre}</td>
              <td className="small">{c.descripcion || '—'}</td>
              <td>{c.cantidadServicios}</td>
              <td>
                <span className={c.activa ? 'badge text-bg-success' : 'badge text-bg-secondary'}>
                  {c.activa ? 'Activa' : 'Inactiva'}
                </span>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Boton texto="Editar" variante="outline-primary" onClick={() => onEditar(c)}/>
                  <Boton texto="Eliminar" variante="outline-danger" onClick={() => onEliminar(c)}/>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaCategorias
