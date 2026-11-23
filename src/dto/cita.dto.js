export function citaRequestDto(formulario) {
  return {
    mascota: formulario.mascota.trim(),
    codigoServicio: formulario.codigoServicio,
    fecha: formulario.fecha,
    hora: formulario.hora,
  }
}

export function reprogramarRequestDto(fecha, hora) {
  return { fecha, hora }
}
