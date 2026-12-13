import { useEffect, useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import PlantillaAdmin from '../components/templates/PlantillaAdmin'
import TablaConteo from '../components/organisms/TablaConteo'
import CampoTexto from '../components/atoms/CampoTexto'
import Boton from '../components/atoms/Boton'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import * as reporteService from '../services/reporteService'
import { hoyISO } from '../utils/fechas'
import { formatoFecha } from '../utils/formato'

const NOMBRES_ESTADO = {
  pendiente: 'Pendientes', confirmada: 'Confirmadas', reprogramada: 'Reagendadas',
  rechazada: 'Rechazadas', cancelada: 'Canceladas',
}

function inicioDeMes() {
  return `${hoyISO().slice(0, 8)}01`
}

function TarjetaTotal({ titulo, valor }) {
  return (
    <div className="card text-center h-100 shadow-sm">
      <div className="card-body">
        <p className="text-muted mb-1">{titulo}</p>
        <p className="display-6 fw-semibold mb-0">{valor}</p>
      </div>
    </div>
  )
}

export default function AdminReportes() {
  const [desde, setDesde] = useState(inicioDeMes())
  const [hasta, setHasta] = useState(hoyISO())
  const [reportes, setReportes] = useState(null)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  useTituloPagina('Admin: reportes')

  async function consultar(fechaDesde, fechaHasta) {
    if (!fechaDesde || !fechaHasta) {
      setError('Indica las dos fechas del período.')
      return
    }
    if (fechaHasta < fechaDesde) {
      setError('La fecha hasta no puede ser anterior a la fecha desde.')
      return
    }
    setCargando(true)
    setError('')
    try {
      const [atenciones, pacientes, citas] = await Promise.all([
        reporteService.obtenerReporteAtenciones(fechaDesde, fechaHasta),
        reporteService.obtenerReportePacientesNuevos(fechaDesde, fechaHasta),
        reporteService.obtenerReporteCitas(fechaDesde, fechaHasta),
      ])
      setReportes({ atenciones, pacientes, citas })
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    consultar(inicioDeMes(), hoyISO())
  }, [])

  function enviar(e) {
    e.preventDefault()
    consultar(desde, hasta)
  }

  return (
    <PlantillaAdmin>
      <h1 className="mb-4">Reportes de atención</h1>

      <form onSubmit={enviar} noValidate className="row g-3 align-items-end mb-4">
        <div className="col-12 col-sm-5 col-md-3">
          <label htmlFor="reporte-desde" className="form-label">Desde</label>
          <CampoTexto id="reporte-desde" type="date" max={hasta} value={desde} onChange={(e) => setDesde(e.target.value)}/>
        </div>
        <div className="col-12 col-sm-5 col-md-3">
          <label htmlFor="reporte-hasta" className="form-label">Hasta</label>
          <CampoTexto id="reporte-hasta" type="date" min={desde} value={hasta} onChange={(e) => setHasta(e.target.value)}/>
        </div>
        <div className="col-12 col-sm-2">
          <Boton type="submit" texto={cargando ? 'Consultando...' : 'Consultar'} disabled={cargando}/>
        </div>
      </form>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {reportes && (
        <>
          <Row xs={1} md={3} className="g-3 mb-4">
            <Col><TarjetaTotal titulo="Atenciones registradas" valor={reportes.atenciones.total}/></Col>
            <Col><TarjetaTotal titulo="Pacientes nuevos" valor={reportes.pacientes.total}/></Col>
            <Col><TarjetaTotal titulo="Citas en el período" valor={reportes.citas.total}/></Col>
          </Row>

          <h2 className="h4">Atenciones</h2>
          <Row xs={1} lg={2} className="g-3 mb-4">
            <Col>
              <TablaConteo
                id="atenciones-dia"
                titulo="Atenciones por día"
                encabezado="Día"
                filas={reportes.atenciones.porDia}
                mostrarEtiqueta={formatoFecha}/>
            </Col>
            <Col>
              <TablaConteo
                id="atenciones-especie"
                titulo="Atenciones por especie"
                encabezado="Especie"
                filas={reportes.atenciones.detalle}/>
            </Col>
          </Row>

          <h2 className="h4">Pacientes nuevos</h2>
          <Row xs={1} lg={2} className="g-3 mb-4">
            <Col>
              <TablaConteo
                id="pacientes-dia"
                titulo="Pacientes registrados por día"
                encabezado="Día"
                filas={reportes.pacientes.porDia}
                mostrarEtiqueta={formatoFecha}/>
            </Col>
            <Col>
              <TablaConteo
                id="pacientes-especie"
                titulo="Pacientes nuevos por especie"
                encabezado="Especie"
                filas={reportes.pacientes.detalle}/>
            </Col>
          </Row>

          <h2 className="h4">Citas</h2>
          <Row xs={1} lg={2} className="g-3">
            <Col>
              <TablaConteo
                id="citas-estado"
                titulo="Citas por estado"
                encabezado="Estado"
                filas={reportes.citas.detalle}
                mostrarEtiqueta={(estado) => NOMBRES_ESTADO[estado] ?? estado}/>
            </Col>
            <Col>
              <TablaConteo
                id="citas-dia"
                titulo="Citas por día"
                encabezado="Día"
                filas={reportes.citas.porDia}
                mostrarEtiqueta={formatoFecha}/>
            </Col>
          </Row>
        </>
      )}
    </PlantillaAdmin>
  )
}
