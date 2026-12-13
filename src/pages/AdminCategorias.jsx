import { useState } from 'react'
import { Row, Col, Modal } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import FormularioCategoria from '../components/organisms/FormularioCategoria'
import TablaCategorias from '../components/organisms/TablaCategorias'
import Boton from '../components/atoms/Boton'
import { useCategorias } from '../context/CategoriasContext'
import { useServicios } from '../context/ServiciosContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'

export default function AdminCategorias() {
  const { categorias, cargando, error: errorLista, crear, actualizar, eliminar } = useCategorias()
  const { recargar: recargarServicios } = useServicios()
  const [enEdicion, setEnEdicion] = useState(null)
  const [porEliminar, setPorEliminar] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardadas, setGuardadas] = useState(0)

  useTituloPagina('Admin: categorías')

  async function guardar(dto) {
    setMensaje('')
    setError('')
    try {
      if (enEdicion) {
        await actualizar(enEdicion.id, dto)
        setMensaje(`Categoría "${dto.nombre}" actualizada.`)
        setEnEdicion(null)
        recargarServicios()
      } else {
        await crear(dto)
        setMensaje(`Categoría "${dto.nombre}" creada.`)
      }
      setGuardadas((anterior) => anterior + 1)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
  }

  async function confirmarEliminacion() {
    setMensaje('')
    setError('')
    try {
      await eliminar(porEliminar.id)
      setMensaje(`Categoría "${porEliminar.nombre}" eliminada.`)
      if (enEdicion && enEdicion.id === porEliminar.id) setEnEdicion(null)
    } catch (e) {
      setError(obtenerMensajeError(e))
    }
    setPorEliminar(null)
  }

  const claveFormulario = enEdicion ? `editar-${enEdicion.id}` : `nueva-${guardadas}`

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Administrar categorías</h1>

      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {errorLista && <div className="alert alert-danger" role="alert">{errorLista}</div>}

      <Modal show={Boolean(porEliminar)} onHide={() => setPorEliminar(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Eliminar categoría</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que quieres eliminar "{porEliminar?.nombre}"? Si tiene servicios asociados, el sistema no lo
          permitirá: primero hay que moverlos a otra categoría o desactivarla.
        </Modal.Body>
        <Modal.PiePagina>
          <Boton texto="Cancelar" variante="secondary" onClick={() => setPorEliminar(null)}/>
          <Boton texto="Sí, eliminar" variante="danger" onClick={confirmarEliminacion}/>
        </Modal.PiePagina>
      </Modal>

      <Row className="g-4">
        <Col xs={12} lg={4}>
          <FormularioCategoria
            key={claveFormulario}
            categoria={enEdicion}
            nombresExistentes={categorias.map((c) => c.nombre)}
            onGuardar={guardar}
            onCancelar={enEdicion ? () => setEnEdicion(null) : undefined}/>
        </Col>
        <Col xs={12} lg={8}>
          {cargando ? (
            <p role="status">Cargando categorías...</p>
          ) : (
            <TablaCategorias categorias={categorias} onEditar={setEnEdicion} onEliminar={setPorEliminar}/>
          )}
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}
