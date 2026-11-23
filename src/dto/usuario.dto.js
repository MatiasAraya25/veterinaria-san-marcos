export function loginRequestDto(formulario) {
  return {
    email: formulario.email.trim().toLowerCase(),
    clave: formulario.clave,
  }
}

export function registroRequestDto(formulario) {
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
