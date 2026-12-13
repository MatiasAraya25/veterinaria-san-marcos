export function citaSolicitudDto(formulario) {
  return {
    mascotaId: Number(formulario.mascotaId),
    codigoServicio: formulario.codigoServicio,
    fecha: formulario.fecha,
    hora: formulario.hora,
    motivo: formulario.motivo.trim(),
  }
}

export function reprogramarSolicitudDto(fecha, hora) {
  return { fecha, hora }
}
