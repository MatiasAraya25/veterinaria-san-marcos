const ESTILOS = {
  vigente: { clase: 'bg-success', texto: 'Vigente' },
  'por-vencer': { clase: 'bg-warning text-dark', texto: 'Por vencer' },
  vencida: { clase: 'bg-danger', texto: 'Vencida' },
}

function EtiquetaVacuna({ estado }) {
  const { clase, texto } = ESTILOS[estado] ?? ESTILOS.vigente
  return <span className={`badge ${clase}`}>{texto}</span>
}

export default EtiquetaVacuna
