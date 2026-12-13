import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import {
  validarObligatorio,
  validarCorreo,
  validarTelefono,
  validarLargo,
  hayErrores,
} from '../../utils/validaciones'

const MOTIVOS = ['Consulta sobre un servicio', 'Reprogramar una cita', 'Precios y convenios', 'Reclamo o sugerencia']

const VACIO = { nombre: '', email: '', telefono: '', motivo: '', mensaje: '' }

function FormularioContacto({ onEnviar }) {
  const [valores, setValores] = useState(VACIO)
  const [errores, setErrores] = useState({})

  function cambiar(campo) {
    return (e) => setValores((anterior) => ({ ...anterior, [campo]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = {
      nombre: validarObligatorio(valores.nombre, 'Ingresa tu nombre'),
      email: validarCorreo(valores.email),
      telefono: validarTelefono(valores.telefono),
      motivo: validarObligatorio(valores.motivo, 'Indica el motivo del mensaje'),
      mensaje: validarLargo(valores.mensaje, 10, 500, 'El mensaje'),
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onEnviar({
      nombre: valores.nombre.trim(),
      email: valores.email.trim().toLowerCase(),
      telefono: valores.telefono.trim(),
      motivo: valores.motivo.trim(),
      mensaje: valores.mensaje.trim(),
    })
    setValores(VACIO)
  }

  return (
    <form onSubmit={enviar} noValidate>
      <CampoFormulario
        id="contacto-nombre"
        etiqueta="Nombre"
        autoComplete="name"
        maxLength={100}
        value={valores.nombre}
        onChange={cambiar('nombre')}
        error={errores.nombre}/>

      <div className="row">
        <div className="col-12 col-md-6">
          <CampoFormulario
            id="contacto-email"
            etiqueta="Correo electrónico"
            type="email"
            placeholder="nombre@correo.cl"
            autoComplete="email"
            value={valores.email}
            onChange={cambiar('email')}
            error={errores.email}/>
        </div>
        <div className="col-12 col-md-6">
          <CampoFormulario
            id="contacto-telefono"
            etiqueta="Teléfono (opcional)"
            type="tel"
            placeholder="+56 9 1234 5678"
            autoComplete="tel"
            value={valores.telefono}
            onChange={cambiar('telefono')}
            error={errores.telefono}/>
        </div>
      </div>

      <CampoFormulario
        id="contacto-motivo"
        etiqueta="Motivo"
        placeholder="Escribe o elige una sugerencia"
        list="contacto-motivos"
        autoComplete="off"
        value={valores.motivo}
        onChange={cambiar('motivo')}
        error={errores.motivo}/>
      <datalist id="contacto-motivos">
        {MOTIVOS.map((m) => (
          <option key={m} value={m}/>
        ))}
      </datalist>

      <CampoFormulario id="contacto-mensaje" etiqueta="Mensaje" error={errores.mensaje} ayuda="Entre 10 y 500 caracteres.">
        <textarea
          id="contacto-mensaje"
          name="mensaje"
          className={errores.mensaje ? 'form-control campo-error' : 'form-control'}
          rows="4"
          maxLength={500}
          value={valores.mensaje}
          onChange={cambiar('mensaje')}/>
      </CampoFormulario>

      <Boton type="submit" texto="Enviar mensaje"/>
    </form>
  )
}

export default FormularioContacto
