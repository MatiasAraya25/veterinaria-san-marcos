function CampoTexto(props) {
  const clases = props.invalido ? 'form-control campo-error' : 'form-control'

  return (
    <input
      id={props.id}
      name={props.name || props.id}
      type={props.type || 'text'}
      className={clases}
      placeholder={props.placeholder}
      value={props.value}
      onChange={props.onChange}
      min={props.min}
      max={props.max}
      step={props.step}
      maxLength={props.maxLength}
      autoComplete={props.autoComplete}
      list={props.list}
      aria-invalid={props.invalido ? 'true' : undefined}
      aria-describedby={props.invalido && props.id ? `${props.id}-error` : undefined}
    />
  )
}

export default CampoTexto
