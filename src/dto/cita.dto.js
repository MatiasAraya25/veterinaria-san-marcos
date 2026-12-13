export function citaSolicitudDto(formulario) {
  return {
    mascota: formulario.mascota.trim(),
    codigoServicio: formulario.codigoServicio,
    fecha: formulario.fecha,
    hora: formulario.hora,
  }
}

export function reprogramarSolicitudDto(fecha, hora) {
  return { fecha, hora }
}
