import { formatoFecha } from '../../utils/formato'
import { textoVencimiento } from '../../utils/vacunas'

function AvisoVacunas({ vacunas = [], mostrarDueno = false }) {
  if (vacunas.length === 0) return null

  return (
    <div className="alert alert-warning" role="status">
      <h2 className="h6 mb-2">Vacunas por vencer</h2>
      <ul className="mb-0">
        {vacunas.map((v) => (
          <li key={v.id}>
            <strong>{v.mascota}</strong>{mostrarDueno ? ` (${v.duenoNombre})` : ''}: {v.nombre}, vence el{' '}
            {formatoFecha(v.fechaVencimiento)} — {textoVencimiento(v.diasParaVencer)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AvisoVacunas
