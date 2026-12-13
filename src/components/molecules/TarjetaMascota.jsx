import Boton from '../atoms/Boton'
import { formatoFecha } from '../../utils/formato'

const ICONOS = { Perro: '🐶', Gato: '🐱', Ave: '🐦', Conejo: '🐰', Otro: '🐾' }

function TarjetaMascota({ mascota, onVerFicha, onEditar }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h3 className="h5 mb-0">
            <span aria-hidden="true">{ICONOS[mascota.especie] ?? ICONOS.Otro}</span> {mascota.nombre}
          </h3>
          {!mascota.activa && <span className="badge bg-secondary">Inactiva</span>}
        </div>
        <ul className="list-unstyled small mb-3 flex-grow-1">
          <li>{mascota.especie}{mascota.raza ? ` · ${mascota.raza}` : ''} · {mascota.sexo}</li>
          {mascota.fechaNacimiento && <li>Nació el {formatoFecha(mascota.fechaNacimiento)}</li>}
          {mascota.peso && <li>Peso: {mascota.peso} kg</li>}
        </ul>
        <div className="d-flex gap-2 flex-wrap">
          <Boton texto="Ver ficha" onClick={() => onVerFicha(mascota)} />
          {onEditar && <Boton texto="Editar" variante="outline-primary" onClick={() => onEditar(mascota)} />}
        </div>
      </div>
    </div>
  )
}

export default TarjetaMascota
