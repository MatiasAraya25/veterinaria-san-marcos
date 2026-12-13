import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import CampoTexto from '../atoms/CampoTexto'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { validarObligatorio, validarLargo, validarPeso, hayErrores } from '../../utils/validaciones'
import { hoyISO, sumarDias } from '../../utils/fechas'
import { atencionSolicitudDto } from '../../dto/mascota.dto'

const VACUNAS_FRECUENTES = [
  'Antirrábica', 'Séxtuple canina', 'Bordetella', 'Triple felina', 'Bivalente felina', 'Leucemia felina',
]

const VACIA = {
  citaId: '', motivo: '', diagnostico: '', tratamiento: '', medicamentos: '', peso: '',
  proximoControl: '', vacuna: '', vencimientoVacuna: '',
}

function AreaTexto({ id, valor, onChange, invalido, filas = 3, maximo = 500 }) {
  return (
    <textarea
      id={id}
      className={invalido ? 'form-control campo-error' : 'form-control'}
      rows={filas}
      maxLength={maximo}
      value={valor}
      onChange={onChange}
      aria-invalid={invalido ? 'true' : undefined}/>
  )
}

function FormularioAtencion({ citas = [], guardando = false, onGuardar }) {
  const [valores, setValores] = useState(VACIA)
  const [errores, setErrores] = useState({})
  const manana = sumarDias(hoyISO(), 1)

  function cambiar(campo) {
    return (e) => setValores((anterior) => ({ ...anterior, [campo]: e.target.value }))
  }

  function elegirCita(e) {
    const id = e.target.value
    const cita = citas.find((c) => String(c.id) === id)
    setValores((anterior) => ({
      ...anterior,
      citaId: id,
      motivo: anterior.motivo === '' && cita ? cita.motivo || cita.servicio : anterior.motivo,
    }))
  }

  function enviar(e) {
    e.preventDefault()
    const conVacuna = valores.vacuna.trim() !== ''
    const nuevosErrores = {
      motivo: validarObligatorio(valores.motivo, 'Ingresa el motivo de la atención') || validarLargo(valores.motivo, 0, 255, 'El motivo'),
      diagnostico: validarObligatorio(valores.diagnostico, 'Ingresa el diagnóstico') || validarLargo(valores.diagnostico, 0, 500, 'El diagnóstico'),
      peso: validarPeso(valores.peso),
      proximoControl: valores.proximoControl && valores.proximoControl <= hoyISO()
        ? 'El próximo control debe ser una fecha futura' : '',
      vencimientoVacuna: conVacuna && (!valores.vencimientoVacuna || valores.vencimientoVacuna <= hoyISO())
        ? 'Indica una fecha de vencimiento futura para la vacuna' : '',
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onGuardar(atencionSolicitudDto(valores))
  }

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm formulario-atencion">
      <div className="card-body">
        <h2 className="h4 mb-3">Registrar atención</h2>

        {citas.length > 0 && (
          <CampoFormulario id="atencion-cita" etiqueta="Cita asociada (opcional)">
            <Selector
              id="atencion-cita"
              placeholder="Atención sin cita"
              opciones={citas.map((c) => ({ valor: String(c.id), texto: `${c.fecha} ${c.hora} · ${c.servicio}` }))}
              value={valores.citaId}
              onChange={elegirCita}/>
          </CampoFormulario>
        )}

        <CampoFormulario
          id="atencion-motivo"
          etiqueta="Motivo de la consulta"
          maxLength={255}
          value={valores.motivo}
          onChange={cambiar('motivo')}
          error={errores.motivo}/>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <CampoFormulario id="atencion-diagnostico" etiqueta="Diagnóstico" error={errores.diagnostico}>
              <AreaTexto
                id="atencion-diagnostico"
                valor={valores.diagnostico}
                onChange={cambiar('diagnostico')}
                invalido={Boolean(errores.diagnostico)}/>
            </CampoFormulario>
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario id="atencion-tratamiento" etiqueta="Tratamiento (opcional)">
              <AreaTexto id="atencion-tratamiento" valor={valores.tratamiento} onChange={cambiar('tratamiento')}/>
            </CampoFormulario>
          </div>
        </div>

        <CampoFormulario id="atencion-medicamentos" etiqueta="Medicamentos indicados (opcional)">
          <AreaTexto id="atencion-medicamentos" filas={2} valor={valores.medicamentos} onChange={cambiar('medicamentos')}/>
        </CampoFormulario>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <CampoFormulario id="atencion-peso" etiqueta="Peso actual en kg (opcional)" error={errores.peso}>
              <CampoTexto
                id="atencion-peso"
                type="number"
                min="0.1"
                max="150"
                step="0.1"
                value={valores.peso}
                onChange={cambiar('peso')}
                invalido={Boolean(errores.peso)}/>
            </CampoFormulario>
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario id="atencion-control" etiqueta="Próximo control (opcional)" error={errores.proximoControl}>
              <CampoTexto
                id="atencion-control"
                type="date"
                min={manana}
                value={valores.proximoControl}
                onChange={cambiar('proximoControl')}
                invalido={Boolean(errores.proximoControl)}/>
            </CampoFormulario>
          </div>
        </div>

        <fieldset className="border rounded p-3 mb-3">
          <legend className="h6 w-auto px-2">Vacuna aplicada (opcional)</legend>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <CampoFormulario
                id="atencion-vacuna"
                etiqueta="Vacuna"
                list="vacunas-frecuentes"
                maxLength={80}
                value={valores.vacuna}
                onChange={cambiar('vacuna')}/>
              <datalist id="vacunas-frecuentes">
                {VACUNAS_FRECUENTES.map((v) => <option key={v} value={v}/>)}
              </datalist>
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario id="atencion-vencimiento" etiqueta="Vence el" error={errores.vencimientoVacuna}>
                <CampoTexto
                  id="atencion-vencimiento"
                  type="date"
                  min={manana}
                  value={valores.vencimientoVacuna}
                  onChange={cambiar('vencimientoVacuna')}
                  invalido={Boolean(errores.vencimientoVacuna)}/>
              </CampoFormulario>
            </div>
          </div>
        </fieldset>

        <Boton type="submit" texto={guardando ? 'Guardando...' : 'Guardar atención'} disabled={guardando}/>
      </div>
    </form>
  )
}

export default FormularioAtencion
