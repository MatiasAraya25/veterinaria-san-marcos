function Selector (props) {
    const clases = props.invalido ? 'form-select campo-error' : 'form-select'

    return (
    <select id={props.id} name={props.name || props.id} className={clases} value={props.value} onChange={props.onChange}>
      <option value="">{props.placeholder || 'Seleccione una opción'}</option>
      {props.opciones.map((opcion) => {
        const valor = typeof opcion === 'object' ? opcion.valor : opcion
        const texto = typeof opcion === 'object' ? opcion.texto : opcion
        return (
          <option key={valor} value={valor}>
            {texto}
          </option>
        )
      })}
    </select>
  )
}

export default Selector;
