import { useEffect, useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import SelectorFechaHora from '../molecules/SelectorFechaHora'
import Selector from '../atoms/Selector'
import Boton from '../atoms/Boton'
import { validarObligatorio, validarLargo, hayErrores } from '../../utils/validaciones'
import { esUrgencia, calcularPrecioCita, RECARGO_URGENCIA, HORAS_URGENCIA } from '../../utils/precios'
import { formatoCLP } from '../../utils/formato'
import { citaSolicitudDto } from '../../dto/cita.dto'


function FormularioSolicitudCita(props) {

  const elegido = props.servicios.find((s) => s.codigo === props.codigoInicial)
  const mascotas = (props.mascotas || []).filter((m) => m.activa)

  const [mascotaId, setMascotaId] = useState(mascotas.length === 1 ? String(mascotas[0].id) : '')
  const [nombreServicio, setNombreServicio] = useState(elegido ? elegido.nombre : '')
  const [motivo, setMotivo] = useState('')
  const [fechaHora, setFechaHora] = useState({ fecha: '', hora: '' })
  const [horasLibres, setHorasLibres] = useState(null)
  const [cargandoHoras, setCargandoHoras] = useState(false)
  const [errores, setErrores] = useState({})

  const servicio = props.servicios.find((s) => s.nombre === nombreServicio)
  const urgencia = servicio ? esUrgencia(servicio) : false
  const codigo = servicio ? servicio.codigo : ''
  const obtenerHoras = props.obtenerHoras

  useEffect(() => {
    if (!fechaHora.fecha || !codigo || !obtenerHoras) {
      setHorasLibres(null)
      return
    }
    let activo = true
    setCargandoHoras(true)
    obtenerHoras(fechaHora.fecha, codigo)
      .then((libres) => {
        if (!activo) return
        setHorasLibres(libres)
        setFechaHora((anterior) => (libres.includes(anterior.hora) ? anterior : { ...anterior, hora: '' }))
      })
      .catch(() => {
        if (activo) setHorasLibres(null)
      })
      .finally(() => {
        if (activo) setCargandoHoras(false)
      })
    return () => {
      activo = false
    }
  }, [fechaHora.fecha, codigo, obtenerHoras])

  function cambiarServicio(e) {
    setNombreServicio(e.target.value)
    setFechaHora({ fecha: fechaHora.fecha, hora: '' })
  }

  function enviar(e) {
    e.preventDefault()

    const nuevosErrores = {
      mascota: validarObligatorio(mascotaId, 'Selecciona una mascota'),
      servicio: validarObligatorio(nombreServicio, 'Selecciona un servicio'),
      motivo: validarObligatorio(motivo, 'Cuéntanos el motivo de la consulta') || validarLargo(motivo, 0, 255, 'El motivo'),
      fecha: validarObligatorio(fechaHora.fecha, 'Selecciona una fecha'),
      hora: validarObligatorio(fechaHora.hora, 'Selecciona una hora'),
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    props.onEnviar(citaSolicitudDto({
      mascotaId,
      codigoServicio: servicio.codigo,
      fecha: fechaHora.fecha,
      hora: fechaHora.hora,
      motivo,
    }))
  }

  const horasParaElegir = horasLibres ?? (urgencia ? HORAS_URGENCIA : undefined)
  const sinHoras = horasLibres !== null && horasLibres.length === 0

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm">
      <div className="card-body">
        <CampoFormulario id="cita-mascota" etiqueta="Mascota" error={errores.mascota}>
          <Selector
            id="cita-mascota"
            placeholder="Elige a tu mascota"
            opciones={mascotas.map((m) => ({ valor: String(m.id), texto: `${m.nombre} (${m.especie})` }))}
            value={mascotaId}
            onChange={(e) => setMascotaId(e.target.value)}
            invalido={errores.mascota ? true : false}/>
        </CampoFormulario>

        <CampoFormulario id="cita-servicio" etiqueta="Servicio" error={errores.servicio}>
          <Selector
            id="cita-servicio"
            placeholder="Selecciona un servicio"
            opciones={props.servicios.map((s) => s.nombre)}
            value={nombreServicio}
            onChange={cambiarServicio}
            invalido={errores.servicio ? true : false}/>
        </CampoFormulario>

        <CampoFormulario id="cita-motivo" etiqueta="Motivo de la consulta" error={errores.motivo}>
          <textarea
            id="cita-motivo"
            className={errores.motivo ? 'form-control campo-error' : 'form-control'}
            rows="2"
            maxLength={255}
            placeholder="Ej. Control anual y revisión de la piel"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}/>
        </CampoFormulario>

        <SelectorFechaHora
          fecha={fechaHora.fecha}
          hora={fechaHora.hora}
          onChange={setFechaHora}
          horasDisponibles={horasParaElegir}
        />
        {cargandoHoras && <small className="d-block text-muted" role="status">Buscando horas libres...</small>}
        {sinHoras && !cargandoHoras && (
          <small className="d-block text-danger">No quedan horas libres ese día. Prueba con otra fecha.</small>
        )}
        {errores.fecha && <small className="error-msg">{errores.fecha}</small>}
        {errores.hora && <small className="error-msg">{errores.hora}</small>}

        {servicio && (
          <div className="resumen-precio">
            <p className="mb-1">
              Total estimado: <strong>{formatoCLP(calcularPrecioCita(servicio, fechaHora.hora))}</strong>
            </p>
            {urgencia && (
              <small>
                Las urgencias desde las 19:00 tienen un recargo de {formatoCLP(RECARGO_URGENCIA)}.
              </small>
            )}
          </div>
        )}

        <Boton type="submit" texto={props.enviando ? 'Enviando...' : 'Enviar solicitud'} disabled={props.enviando}/>
      </div>
    </form>
  )
}

export default FormularioSolicitudCita
