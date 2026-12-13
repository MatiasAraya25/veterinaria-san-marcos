import { useState } from 'react';
import CampoTexto from '../atoms/CampoTexto';
import Selector from '../atoms/Selector';
import CampoFormulario from '../molecules/CampoFormulario';
import { servicioSolicitudDto } from '../../dto/servicio.dto';

const ESPECIES = ['Perro', 'Gato', 'Perra', 'Gata', 'Perro / Gato', 'Perra / Gata', 'Ave / Conejo', 'Todas'];

const VACIO = {
  codigo: '',
  categoriaId: '',
  nombre: '',
  especie: '',
  duracion: '',
  precio: '',
  observaciones: '',
  destacado: false,
};

function validar(valores, esEdicion, codigosExistentes) {
  const errores = {};
  const codigo = valores.codigo.trim().toUpperCase();

  if (!esEdicion) {
    if (!codigo) errores.codigo = 'Ingresa el código del servicio.';
    else if (!/^[A-Z]{2}\d{3}$/.test(codigo)) errores.codigo = 'Usa 2 letras y 3 números (ej. SV006).';
    else if (codigosExistentes.includes(codigo)) errores.codigo = 'Ya existe un servicio con ese código.';
  }
  if (!valores.categoriaId) errores.categoriaId = 'Selecciona una categoría.';
  if (!valores.nombre.trim()) errores.nombre = 'Ingresa el nombre del servicio.';
  if (!valores.especie) errores.especie = 'Selecciona la especie.';
  if (!valores.duracion.trim()) errores.duracion = 'Ingresa la duración (ej. 30 min).';
  if (!(Number(valores.precio) > 0)) errores.precio = 'Ingresa un precio mayor a 0.';

  return errores;
}

function FormularioServicio({ servicio, categorias = [], codigosExistentes = [], onGuardar, onCancelar }) {
  const esEdicion = Boolean(servicio);
  const [valores, setValores] = useState({ ...VACIO, ...servicio, categoriaId: servicio ? String(servicio.categoriaId) : '' });
  const [errores, setErrores] = useState({});

  const cambiar = (campo) => (e) =>
    setValores((anterior) => ({ ...anterior, [campo]: e.target.value }));

  function enviar(e) {
    e.preventDefault();
    const nuevosErrores = validar(valores, esEdicion, codigosExistentes);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    onGuardar?.(servicioSolicitudDto(valores));
  }

  const opcionesCategoria = categorias
    .filter((c) => c.activa || String(c.id) === valores.categoriaId)
    .map((c) => ({ valor: String(c.id), texto: c.activa ? c.nombre : `${c.nombre} (inactiva)` }));

  return (
    <form onSubmit={enviar} noValidate className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-3">{esEdicion ? 'Editar servicio' : 'Nuevo servicio'}</h2>

        <div className="row">
          <div className="col-12 col-md-6">
            <CampoFormulario id="servicio-codigo" etiqueta="Código" error={errores.codigo}>
              {esEdicion ? (
                <p id="servicio-codigo" className="form-control-plaintext fw-bold mb-0">{valores.codigo}</p>
              ) : (
                <CampoTexto
                  id="servicio-codigo"
                  placeholder="Ej. SV006"
                  maxLength={5}
                  autoComplete="off"
                  value={valores.codigo}
                  onChange={cambiar('codigo')}
                  invalido={Boolean(errores.codigo)} />
              )}
            </CampoFormulario>
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario id="servicio-categoria" etiqueta="Categoría" error={errores.categoriaId}>
              <Selector
                id="servicio-categoria"
                opciones={opcionesCategoria}
                placeholder="Selecciona una categoría"
                value={valores.categoriaId}
                onChange={cambiar('categoriaId')}
                invalido={Boolean(errores.categoriaId)}
              />
            </CampoFormulario>
          </div>
        </div>

        <CampoFormulario id="servicio-nombre" etiqueta="Nombre del servicio" error={errores.nombre}>
          <CampoTexto
            id="servicio-nombre"
            placeholder="Ej. Consulta general"
            maxLength={100}
            value={valores.nombre}
            onChange={cambiar('nombre')}
            invalido={Boolean(errores.nombre)} />
        </CampoFormulario>

        <div className="row">
          <div className="col-12 col-md-4">
            <CampoFormulario id="servicio-especie" etiqueta="Especie" error={errores.especie}>
              <Selector
                id="servicio-especie"
                opciones={ESPECIES}
                placeholder="Selecciona la especie"
                value={valores.especie}
                onChange={cambiar('especie')}
                invalido={Boolean(errores.especie)}
              />
            </CampoFormulario>
          </div>
          <div className="col-12 col-md-4">
            <CampoFormulario id="servicio-duracion" etiqueta="Duración" error={errores.duracion}>
              <CampoTexto
                id="servicio-duracion"
                placeholder="Ej. 30 min"
                maxLength={20}
                value={valores.duracion}
                onChange={cambiar('duracion')}
                invalido={Boolean(errores.duracion)} />
            </CampoFormulario>
          </div>
          <div className="col-12 col-md-4">
            <CampoFormulario id="servicio-precio" etiqueta="Precio (CLP)" error={errores.precio}>
              <CampoTexto
                id="servicio-precio"
                type="number"
                min="1"
                placeholder="Ej. 15000"
                value={valores.precio}
                onChange={cambiar('precio')}
                invalido={Boolean(errores.precio)} />
            </CampoFormulario>
          </div>
        </div>

        <CampoFormulario id="servicio-observaciones" etiqueta="Observaciones (opcional)">
          <textarea
            id="servicio-observaciones"
            className="form-control"
            rows="3"
            maxLength={255}
            value={valores.observaciones}
            onChange={cambiar('observaciones')}
          />
        </CampoFormulario>

        <div className="form-check mb-3">
          <input
            id="servicio-destacado"
            type="checkbox"
            className="form-check-input"
            checked={Boolean(valores.destacado)}
            onChange={(e) => setValores((anterior) => ({ ...anterior, destacado: e.target.checked }))}
          />
          <label htmlFor="servicio-destacado" className="form-check-label">
            Destacado (se muestra en el inicio)
          </label>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {esEdicion ? 'Guardar cambios' : 'Crear servicio'}
          </button>
          {onCancelar && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default FormularioServicio;
