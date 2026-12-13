export const entradas = [
  {
    id: 'calendario-vacunas',
    titulo: 'Calendario de vacunas para perros y gatos',
    fecha: '2026-11-18',
    autor: 'Equipo clínico San Marcos',
    resumen: 'Qué vacunas necesita tu mascota en cada etapa y por qué no conviene saltarse los refuerzos.',
    parrafos: [
      'Las vacunas protegen a tu mascota de enfermedades graves como el distemper, la parvovirosis o la rabia. Los cachorros y gatitos reciben su primera dosis entre las 6 y 8 semanas de vida, y luego refuerzos cada 3 o 4 semanas hasta completar el esquema.',
      'En adultos, la mayoría de las vacunas se refuerza una vez al año. La antirrábica es obligatoria por ley en Chile y debe mantenerse vigente durante toda la vida del animal.',
      'Te recomendamos revisar la fecha de vencimiento en el historial de tu mascota y agendar el refuerzo con anticipación. Si la vacuna vence, el animal queda desprotegido y en algunos casos hay que reiniciar el esquema.',
    ],
  },
  {
    id: 'control-de-peso',
    titulo: 'Sobrepeso en mascotas: cómo detectarlo a tiempo',
    fecha: '2026-12-02',
    autor: 'Equipo clínico San Marcos',
    resumen: 'Señales de alerta, riesgos para la salud y cómo ayuda un control de peso periódico.',
    parrafos: [
      'Más de la mitad de los perros y gatos que atendemos tiene algún grado de sobrepeso. El exceso de peso aumenta el riesgo de diabetes, problemas articulares y enfermedades cardíacas.',
      'Una forma simple de revisarlo en casa es palpar las costillas: deberían sentirse sin presionar, cubiertas por una capa delgada de grasa. Si no logras sentirlas, es momento de consultar.',
      'En el control de peso evaluamos la condición corporal, ajustamos la porción diaria según la edad y la actividad, y entregamos una pauta de alimentación. Lo ideal es repetir el control cada uno o dos meses hasta llegar al peso objetivo.',
    ],
  },
]

export function buscarEntrada(id) {
  return entradas.find((e) => e.id === id) || null
}
