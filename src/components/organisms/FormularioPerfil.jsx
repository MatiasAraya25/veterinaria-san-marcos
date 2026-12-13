import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { validarLargo, validarTelefono, hayErrores } from '../../utils/validaciones'
import { perfilSolicitudDto } from '../../dto/usuario.dto'

function FormularioPerfil({ usuario, guardando = false, onEnviar }) {
  const [nombre, setNombre] = useState(usuario.nombre || '')
  const [telefono, setTelefono] = useState(usuario.telefono || '')
  const [direccion, setDireccion] = useState(usuario.direccion || '')
  const [errores, setErrores] = useState({})

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = {
      nombre: validarLargo(nombre, 3, 100, 'El nombre'),
      telefono: validarTelefono(telefono),
      direccion: validarLargo(direccion, 0, 150, 'La dirección'),
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onEnviar(perfilSolicitudDto({ nombre, telefono, direccion }))
  }

  return (
    <form onSubmit={enviar} noValidate>
      <CampoFormulario id="perfil-email" etiqueta="Correo electrónico" ayuda="El correo no se puede cambiar desde aquí.">
        <input id="perfil-email" className="form-control" value={usuario.email} readOnly/>
      </CampoFormulario>

      <CampoFormulario
        id="perfil-nombre"
        etiqueta="Nombre completo"
        autoComplete="name"
        maxLength={100}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        error={errores.nombre}/>

      <CampoFormulario
        id="perfil-telefono"
        etiqueta="Teléfono celular (opcional)"
        type="tel"
        placeholder="+56 9 1234 5678"
        autoComplete="tel"
        maxLength={16}
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        error={errores.telefono}/>

      <CampoFormulario
        id="perfil-direccion"
        etiqueta="Dirección (opcional)"
        placeholder="Ej. Av. Brasil 1234, Rancagua"
        autoComplete="street-address"
        maxLength={150}
        value={direccion}
        onChange={(e) => setDireccion(e.target.value)}
        error={errores.direccion}/>

      <Boton type="submit" texto={guardando ? 'Guardando...' : 'Guardar cambios'} disabled={guardando}/>
    </form>
  )
}

export default FormularioPerfil
