import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioServicio from '../components/organisms/FormularioServicio'
import TablaServicios from '../components/organisms/TablaServicios'
import Boton from '../components/atoms/Boton'
import { useServicios } from '../context/ServiciosContext'
import { useCategorias } from '../context/CategoriasContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'

export default function AdminServicios() {
  const { servicios, cargando, error: errorLista, crear, actualizar, eliminar } = useServicios()
  const { categorias, recargar: recargarCategorias } = useCategorias()
  const [enEdicion, setEnEdicion] = useState(null)
  const [porEliminar, setPorEliminar] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardados, setGuardados] = useState(0)

  useTituloPagina('Admin: servicios')

  async function guardar(dto) {
    setMensaje('')
    setError('')
    try {
      if (enEdicion) {
        await actualizar(enEdicion.codigo, dto)
        setMensaje(`Servicio "${dto.nombre}" actualizado.`)
        setEnEdicion(null)
      } else {
        await crear(dto)
        setMensaje(`Servicio "${dto.nombre}" creado.`)
      }
      setGuardados((anterior) => anterior + 1)
      recargarCategorias()
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  async function confirmarEliminacion() {
    setMensaje('')
    setError('')
    try {
      await eliminar(porEliminar.codigo)
      setMensaje(`Servicio "${porEliminar.nombre}" eliminado.`)
      if (enEdicion && enEdicion.codigo === porEliminar.codigo) setEnEdicion(null)
      recargarCategorias()
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
    setPorEliminar(null)
  }


  const claveFormulario = enEdicion ? `editar-${enEdicion.codigo}` : `nuevo-${guardados}`

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Administrar servicios</h1>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      {errorLista && <div className="alert alert-danger">{errorLista}</div>}

      {porEliminar && (
        <div className="alert alert-warning">
          <p>¿Seguro que quieres eliminar "{porEliminar.nombre}"? Esta acción no se puede deshacer.</p>
          <div className="d-flex gap-2">
            <Boton texto="Sí, eliminar" variante="danger" onClick={confirmarEliminacion} />
            <Boton texto="Cancelar" variante="secondary" onClick={() => setPorEliminar(null)}/>
          </div>
        </div>
      )}

      <Row className="g-4">
        <Col xs={12} lg={5}>
          <FormularioServicio
            key={claveFormulario}
            servicio={enEdicion}
            categorias={categorias}
            codigosExistentes={servicios.map((s) => s.codigo)}
            onGuardar={guardar}
            onCancelar={enEdicion ? () => setEnEdicion(null) : undefined}
          />
        </Col>
        <Col xs={12} lg={7}>
          {cargando ? (
            <p role="status">Cargando servicios...</p>
          ) : (
            <TablaServicios servicios={servicios} onEditar={setEnEdicion} onEliminar={setPorEliminar}/>
          )}
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}
