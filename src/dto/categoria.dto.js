export function categoriaSolicitudDto(formulario) {
  return {
    nombre: formulario.nombre.trim(),
    descripcion: (formulario.descripcion || '').trim(),
    activa: formulario.activa,
  }
}
