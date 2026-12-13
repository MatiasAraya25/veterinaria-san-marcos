import { useState } from 'react'
import CampoTexto from '../atoms/CampoTexto'
import Selector from '../atoms/Selector'
import CampoFormulario from '../molecules/CampoFormulario'
import { validarObligatorio, validarCorreo, validarClave, hayErrores } from '../../utils/validaciones'
import { usuarioNuevoDto, usuarioEdicionDto } from '../../dto/usuario.dto'

const ROLES = ['CLIENTE', 'RECEPCIONISTA', 'ADMIN']

const VACIO = { nombre: '', email: '', clave: '', rol: '', activo: true }

function validar(valores, esEdicion) {
  return {
    nombre: validarObligatorio(valores.nombre, 'Ingresa el nombre'),
    email: validarCorreo(valores.email),
    clave: esEdicion && !valores.clave ? '' : validarClave(valores.clave),
    rol: valores.rol ? '' : 'Selecciona un rol',
  }
}

function FormularioUsuario({ usuario, esPropio = false, onGuardar, onCancelar }) {
  const esEdicion = Boolean(usuario)
  const [valores, setValores] = useState({ ...VACIO, ...usuario, clave: '' })
  const [errores, setErrores] = useState({})

  const cambiar = (campo) => (e) =>
    setValores((anterior) => ({ ...anterior, [campo]: e.target.value }))

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = validar(valores, esEdicion)
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onGuardar?.(esEdicion ? usuarioEdicionDto(valores) : usuarioNuevoDto(valores))
  }

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-3">{esEdicion ? 'Editar usuario' : 'Nuevo usuario'}</h2>

        <CampoFormulario etiqueta="Nombre" error={errores.nombre}>
          <CampoTexto placeholder="Ej. Ana Pérez" value={valores.nombre} onChange={cambiar('nombre')} invalido={Boolean(errores.nombre)} />
        </CampoFormulario>

        <CampoFormulario etiqueta="Correo" error={errores.email}>
          <CampoTexto type="email" placeholder="nombre@correo.cl" value={valores.email} onChange={cambiar('email')} invalido={Boolean(errores.email)} />
        </CampoFormulario>

        <CampoFormulario etiqueta={esEdicion ? 'Nueva contraseña (opcional)' : 'Contraseña'} error={errores.clave}>
          <CampoTexto
            type="password"
            placeholder={esEdicion ? 'Déjala vacía para no cambiarla' : 'Mínimo 8 caracteres'}
            value={valores.clave}
            onChange={cambiar('clave')}
            invalido={Boolean(errores.clave)}
          />
        </CampoFormulario>

        <CampoFormulario etiqueta="Rol" error={errores.rol}>
          {esPropio ? (
            <p className="form-control-plaintext fw-bold mb-0">{valores.rol} (no puedes cambiar tu propio rol)</p>
          ) : (
            <Selector opciones={ROLES} placeholder="Selecciona un rol" value={valores.rol} onChange={cambiar('rol')} invalido={Boolean(errores.rol)} />
          )}
        </CampoFormulario>

        {esEdicion && !esPropio && (
          <div className="form-check mb-3">
            <input
              id="usuario-activo"
              type="checkbox"
              className="form-check-input"
              checked={valores.activo}
              onChange={(e) => setValores((anterior) => ({ ...anterior, activo: e.target.checked }))}
            />
            <label htmlFor="usuario-activo" className="form-check-label">Cuenta activa (puede iniciar sesión)</label>
          </div>
        )}

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {esEdicion ? 'Guardar cambios' : 'Crear usuario'}
          </button>
          {onCancelar && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export default FormularioUsuario
