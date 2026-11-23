export function servicioRequestDto(formulario) {
  return {
    codigo: formulario.codigo.trim().toUpperCase(),
    categoria: formulario.categoria,
    nombre: formulario.nombre.trim(),
    especie: formulario.especie,
    duracion: formulario.duracion.trim(),
    precio: Number(formulario.precio),
    observaciones: (formulario.observaciones || '').trim(),
  }
}
