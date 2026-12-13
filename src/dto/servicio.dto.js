export function servicioSolicitudDto(formulario) {
  return {
    codigo: formulario.codigo.trim().toUpperCase(),
    categoriaId: Number(formulario.categoriaId),
    nombre: formulario.nombre.trim(),
    especie: formulario.especie,
    duracion: formulario.duracion.trim(),
    precio: Number(formulario.precio),
    observaciones: (formulario.observaciones || '').trim(),
    destacado: Boolean(formulario.destacado),
  }
}
