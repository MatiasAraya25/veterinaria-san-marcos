import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import CampoTexto from '../atoms/CampoTexto'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { validarObligatorio, validarLargo, validarPeso, hayErrores } from '../../utils/validaciones'
import { hoyISO } from '../../utils/fechas'
import { mascotaSolicitudDto } from '../../dto/mascota.dto'

const ESPECIES = ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro']
const SEXOS = ['Macho', 'Hembra']

const VACIA = { nombre: '', especie: '', raza: '', sexo: '', fechaNacimiento: '', peso: '', activa: true, duenoId: '' }

function valoresIniciales(mascota) {
  if (!mascota) return VACIA
  return {
    ...VACIA,
    ...mascota,
    raza: mascota.raza || '',
    fechaNacimiento: mascota.fechaNacimiento || '',
    peso: mascota.peso === null || mascota.peso === undefined ? '' : String(mascota.peso),
    duenoId: '',
  }
}

function FormularioMascota({ mascota, duenos, guardando = false, onGuardar, onCancelar }) {
  const esEdicion = Boolean(mascota)
  const pideDueno = Boolean(duenos) && !esEdicion
  const [valores, setValores] = useState(valoresIniciales(mascota))
  const [errores, setErrores] = useState({})

  function cambiar(campo) {
    return (e) => setValores((anterior) => ({ ...anterior, [campo]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = {
      nombre: validarLargo(valores.nombre, 2, 60, 'El nombre'),
      especie: validarObligatorio(valores.especie, 'Selecciona la especie'),
      sexo: validarObligatorio(valores.sexo, 'Selecciona el sexo'),
      raza: validarLargo(valores.raza, 0, 60, 'La raza'),
      fechaNacimiento: valores.fechaNacimiento > hoyISO() ? 'La fecha de nacimiento no puede ser futura' : '',
      peso: validarPeso(valores.peso),
      dueno: pideDueno ? validarObligatorio(String(valores.duenoId), 'Selecciona el dueño de la mascota') : '',
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    const dueno = pideDueno ? duenos.find((d) => String(d.id) === String(valores.duenoId)) : null
    onGuardar(mascotaSolicitudDto({
      ...valores,
      duenoId: dueno ? dueno.id : '',
      duenoNombre: dueno ? dueno.nombre : '',
    }))
  }

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-3">{esEdicion ? `Editar ficha de ${mascota.nombre}` : 'Registrar mascota'}</h2>

        {pideDueno && (
          <CampoFormulario id="mascota-dueno" etiqueta="Dueño" error={errores.dueno}>
            <Selector
              id="mascota-dueno"
              placeholder="Elige el dueño"
              opciones={duenos.map((d) => ({ valor: String(d.id), texto: d.nombre }))}
              value={valores.duenoId}
              onChange={cambiar('duenoId')}
              invalido={Boolean(errores.dueno)}/>
          </CampoFormulario>
        )}

        <CampoFormulario
          id="mascota-nombre"
          etiqueta="Nombre"
          placeholder="Ej. Luna"
          maxLength={60}
          autoComplete="off"
          value={valores.nombre}
          onChange={cambiar('nombre')}
          error={errores.nombre}/>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <CampoFormulario id="mascota-especie" etiqueta="Especie" error={errores.especie}>
              <Selector
                id="mascota-especie"
                placeholder="Elige la especie"
                opciones={ESPECIES}
                value={valores.especie}
                onChange={cambiar('especie')}
                invalido={Boolean(errores.especie)}/>
            </CampoFormulario>
          </div>
          <div className="col-12 col-sm-6">
            <CampoFormulario id="mascota-sexo" etiqueta="Sexo" error={errores.sexo}>
              <Selector
                id="mascota-sexo"
                placeholder="Elige el sexo"
                opciones={SEXOS}
                value={valores.sexo}
                onChange={cambiar('sexo')}
                invalido={Boolean(errores.sexo)}/>
            </CampoFormulario>
          </div>
        </div>

        <CampoFormulario
          id="mascota-raza"
          etiqueta="Raza (opcional)"
          placeholder="Ej. Mestiza"
          maxLength={60}
          value={valores.raza}
          onChange={cambiar('raza')}
          error={errores.raza}/>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <CampoFormulario id="mascota-nacimiento" etiqueta="Fecha de nacimiento (opcional)" error={errores.fechaNacimiento}>
              <CampoTexto
                id="mascota-nacimiento"
                type="date"
                max={hoyISO()}
                value={valores.fechaNacimiento}
                onChange={cambiar('fechaNacimiento')}
                invalido={Boolean(errores.fechaNacimiento)}/>
            </CampoFormulario>
          </div>
          <div className="col-12 col-sm-6">
            <CampoFormulario id="mascota-peso" etiqueta="Peso en kg (opcional)" error={errores.peso}>
              <CampoTexto
                id="mascota-peso"
                type="number"
                min="0.1"
                max="150"
                step="0.1"
                value={valores.peso}
                onChange={cambiar('peso')}
                invalido={Boolean(errores.peso)}/>
            </CampoFormulario>
          </div>
        </div>

        {esEdicion && (
          <div className="form-check mb-3">
            <input
              id="mascota-activa"
              type="checkbox"
              className="form-check-input"
              checked={valores.activa}
              onChange={(e) => setValores((anterior) => ({ ...anterior, activa: e.target.checked }))}/>
            <label htmlFor="mascota-activa" className="form-check-label">Ficha activa</label>
          </div>
        )}

        <div className="d-flex gap-2">
          <Boton
            type="submit"
            texto={guardando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Registrar mascota'}
            disabled={guardando}/>
          {onCancelar && <Boton texto="Cancelar" variante="outline-secondary" onClick={onCancelar}/>}
        </div>
      </div>
    </form>
  )
}

export default FormularioMascota
