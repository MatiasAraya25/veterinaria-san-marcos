export function mascotaSolicitudDto(formulario) {
  const dto = {
    nombre: formulario.nombre.trim(),
    especie: formulario.especie,
    raza: (formulario.raza || '').trim(),
    sexo: formulario.sexo,
    fechaNacimiento: formulario.fechaNacimiento || null,
    peso: formulario.peso === '' || formulario.peso === null ? null : Number(formulario.peso),
    activa: formulario.activa,
  }
  if (formulario.duenoId) {
    dto.duenoId = Number(formulario.duenoId)
    dto.duenoNombre = formulario.duenoNombre
  }
  return dto
}

export function atencionSolicitudDto(formulario) {
  const conVacuna = formulario.vacuna.trim() !== ''
  return {
    citaId: formulario.citaId ? Number(formulario.citaId) : null,
    motivo: formulario.motivo.trim(),
    diagnostico: formulario.diagnostico.trim(),
    tratamiento: formulario.tratamiento.trim(),
    medicamentos: formulario.medicamentos.trim(),
    peso: formulario.peso === '' ? null : Number(formulario.peso),
    proximoControl: formulario.proximoControl || null,
    vacuna: conVacuna ? formulario.vacuna.trim() : null,
    vencimientoVacuna: conVacuna ? formulario.vencimientoVacuna : null,
  }
}
