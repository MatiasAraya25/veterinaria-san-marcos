function TablaConteo({ id, titulo, encabezado, filas = [], mostrarEtiqueta = (etiqueta) => etiqueta }) {
  const maximo = Math.max(1, ...filas.map((f) => f.cantidad))

  return (
    <section className="card h-100 shadow-sm" aria-labelledby={id}>
      <div className="card-body">
        <h3 id={id} className="h6">{titulo}</h3>
        {filas.length === 0 ? (
          <p className="text-muted small mb-0">Sin registros en el período.</p>
        ) : (
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">{encabezado}</th>
                <th scope="col" className="text-end">Cantidad</th>
                <th scope="col" className="w-50"><span className="visually-hidden">Gráfico</span></th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={f.etiqueta}>
                  <td>{mostrarEtiqueta(f.etiqueta)}</td>
                  <td className="text-end fw-semibold">{f.cantidad}</td>
                  <td>
                    <div className="progress" role="presentation" style={{ height: '0.6rem' }}>
                      <div className="progress-bar" style={{ width: `${(f.cantidad / maximo) * 100}%` }}/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

export default TablaConteo
