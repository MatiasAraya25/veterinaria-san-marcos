export const clinica = {
  nombre: 'Veterinaria San Marcos',
  direccion: 'Av. Brasil 1050, Rancagua, Región de O’Higgins',
  telefono: '+56 72 223 4567',
  correo: 'contacto@vetsanmarcos.cl',
  horario: [
    { dias: 'Lunes a viernes', horas: '09:00 a 19:00' },
    { dias: 'Sábado', horas: '09:00 a 14:00' },
    { dias: 'Urgencias', horas: 'Todos los días hasta las 21:00' },
  ],
  latitud: -34.1676,
  longitud: -70.7469,
  indicaciones: [
    'A dos cuadras de la Plaza de los Héroes, en dirección al poniente.',
    'Estacionamiento para clientes por calle Gamero.',
    'Micros con parada en Av. Brasil esquina Almarza.',
  ],
}

export function urlMapaEmbebido({ latitud, longitud }, margen = 0.004) {
  const caja = [longitud - margen, latitud - margen, longitud + margen, latitud + margen].join('%2C')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${caja}&layer=mapnik&marker=${latitud}%2C${longitud}`
}

export function urlComoLlegar({ latitud, longitud }) {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitud},${longitud}`
}
