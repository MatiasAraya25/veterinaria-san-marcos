import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import Boton from '../atoms/Boton'
import { validarLargo, hayErrores } from '../../utils/validaciones'
import { categoriaSolicitudDto } from '../../dto/categoria.dto'

const VACIA = { nombre: '', descripcion: '', activa: true }

function FormularioCategoria({ categoria, nombresExistentes = [], onGuardar, onCancelar }) {
  const esEdicion = Boolean(categoria)
  const [valores, setValores] = useState({ ...VACIA, ...categoria })
  const [errores, setErrores] = useState({})

  function cambiar(campo) {
    return (e) => setValores((anterior) => ({ ...anterior, [campo]: e.target.value }))
  }

  function enviar(e) {
    e.preventDefault()
    const nombre = valores.nombre.trim()
    const repetido = nombresExistentes
      .filter((n) => !esEdicion || n.toLowerCase() !== categoria.nombre.toLowerCase())
      .some((n) => n.toLowerCase() === nombre.toLowerCase())

    const nuevosErrores = {
      nombre: repetido ? 'Ya existe una categoría con ese nombre.' : validarLargo(nombre, 3, 30, 'El nombre'),
      descripcion: validarLargo(valores.descripcion, 0, 255, 'La descripción'),
    }
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    onGuardar?.(categoriaSolicitudDto(valores))
  }

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-3">{esEdicion ? 'Editar categoría' : 'Nueva categoría'}</h2>

        <CampoFormulario
          id="categoria-nombre"
          etiqueta="Nombre"
          placeholder="Ej. Peluquería"
          maxLength={30}
          autoComplete="off"
          value={valores.nombre}
          onChange={cambiar('nombre')}
          error={errores.nombre}/>

        <CampoFormulario id="categoria-descripcion" etiqueta="Descripción (opcional)" error={errores.descripcion}>
          <textarea
            id="categoria-descripcion"
            className={errores.descripcion ? 'form-control campo-error' : 'form-control'}
            rows="3"
            maxLength={255}
            value={valores.descripcion}
            onChange={cambiar('descripcion')}/>
        </CampoFormulario>

        <div className="form-check mb-3">
          <input
            id="categoria-activa"
            type="checkbox"
            className="form-check-input"
            checked={valores.activa}
            onChange={(e) => setValores((anterior) => ({ ...anterior, activa: e.target.checked }))}/>
          <label htmlFor="categoria-activa" className="form-check-label">
            Activa (visible en el catálogo)
          </label>
        </div>

        <div className="d-flex gap-2">
          <Boton type="submit" texto={esEdicion ? 'Guardar cambios' : 'Crear categoría'}/>
          {onCancelar && <Boton texto="Cancelar" variante="outline-secondary" onClick={onCancelar}/>}
        </div>
      </div>
    </form>
  )
}

export default FormularioCategoria
