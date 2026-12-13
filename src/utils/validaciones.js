export function validarObligatorio(valor, mensaje = 'Este campo es obligatorio') {
  if (!valor || valor.trim() === '') return mensaje
  return ''
}

export function validarCorreo(valor) {
  if (!valor || valor.trim() === '') return 'Ingresa tu correo'
  const partes = valor.trim().split('@')

  if (partes.length !== 2 || partes[0] === '' || !partes[1].includes('.')) {
    return 'Ingresa un correo válido (ej. nombre@correo.cl)'
  }
  return ''
}

export function validarClave(valor) {
  if (!valor || valor.length < 8) return 'La contraseña debe tener al menos 8 caracteres'
  return ''
}

export function validarNumero(valor, minimo = 0) {
  if (valor === '' || isNaN(Number(valor))) return 'Ingresa un número válido'
  if (Number(valor) < minimo) return `Debe ser mayor o igual a ${minimo}`
  return ''
}

export function validarConfirmacion(clave, confirmacion) {
  if (clave !== confirmacion) return 'Las contraseñas no coinciden'
  return ''
}

export function validarTelefono(valor, obligatorio = false) {
  const limpio = (valor || '').replace(/\s/g, '')
  if (limpio === '') return obligatorio ? 'Ingresa tu teléfono' : ''
  if (!/^(\+?56)?9\d{8}$/.test(limpio)) return 'Ingresa un celular válido (ej. +56 9 1234 5678)'
  return ''
}

export function validarLargo(valor, minimo, maximo, nombreCampo) {
  const largo = (valor || '').trim().length
  if (largo < minimo) return `${nombreCampo} debe tener al menos ${minimo} caracteres`
  if (largo > maximo) return `${nombreCampo} puede tener hasta ${maximo} caracteres`
  return ''
}

export function validarPeso(valor) {
  if (valor === '' || valor === null || valor === undefined) return ''
  const numero = Number(valor)
  if (isNaN(numero) || numero <= 0 || numero > 150) return 'Ingresa un peso entre 0,1 y 150 kg'
  return ''
}

export function hayErrores(errores) {
  return Object.values(errores).some((mensaje) => mensaje !== '')
}
