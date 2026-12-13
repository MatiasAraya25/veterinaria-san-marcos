export function inicioSesionSolicitudDto(formulario) {
  return {
    email: formulario.email.trim().toLowerCase(),
    clave: formulario.clave,
  }
}

export function registroSolicitudDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    email: formulario.email.trim().toLowerCase(),
    clave: formulario.clave,
  }
}

export function usuarioNuevoDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    email: formulario.email.trim().toLowerCase(),
    clave: formulario.clave,
    rol: formulario.rol,
  }
}

export function perfilSolicitudDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    telefono: formulario.telefono.trim(),
    direccion: formulario.direccion.trim(),
  }
}

export function usuarioEdicionDto(formulario) {
  const dto = {
    nombre: formulario.nombre.trim(),
    email: formulario.email.trim().toLowerCase(),
    rol: formulario.rol,
    activo: formulario.activo,
  }
  if (formulario.clave) dto.clave = formulario.clave
  return dto
}
