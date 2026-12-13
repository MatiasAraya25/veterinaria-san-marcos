import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import HistorialClinico from '../components/organisms/HistorialClinico'
import EtiquetaEstadoCita from '../components/atoms/EtiquetaEstadoCita'
import { useAutenticacion } from '../context/AutenticacionContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { obtenerMensajeError } from '../services/api'
import { obtenerHistorial } from '../services/mascotaService'
import { formatoFecha } from '../utils/formato'
import { hoyISO } from '../utils/fechas'

export default function FichaMascota() {
  const { id } = useParams()
  const [parametros] = useSearchParams()
  const { esPersonal } = useAutenticacion()
  const [historial, setHistorial] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useTituloPagina('Ficha de la mascota')

  useEffect(() => {
    let activo = true
    setCargando(true)
    setError('')
    obtenerHistorial(id)
      .then((datos) => {
        if (activo) setHistorial(datos)
      })
      .catch((e) => {
        if (activo) setError(obtenerMensajeError(e))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [id])

  if (cargando) {
    return <PlantillaPublica><p role="status">Cargando ficha...</p></PlantillaPublica>
  }

  if (!historial) {
    return (
      <PlantillaPublica>
        <div className="alert alert-danger" role="alert">{error || 'No encontramos esa mascota.'}</div>
        <Link to={esPersonal ? '/admin/pacientes' : '/mis-mascotas'} className="btn btn-primary">Volver</Link>
      </PlantillaPublica>
    )
  }

  const { mascota, atenciones, vacunas, citas } = historial

  return (
    <PlantillaPublica>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-4">
        <h1 className="mb-0">Ficha de {mascota.nombre}</h1>
        <div className="d-flex gap-2">
          {esPersonal && mascota.activa && (
            <Link to={`/admin/pacientes/${mascota.id}/atencion`} className="btn btn-primary">Registrar atención</Link>
          )}
          <Link to={esPersonal ? '/admin/pacientes' : '/mis-mascotas'} className="btn btn-outline-secondary">Volver</Link>
        </div>
      </div>

      {parametros.get('registrada') && (
        <div className="alert alert-success" role="status">La atención quedó registrada en el historial.</div>
      )}

      <Row className="g-4">
        <Col xs={12} lg={4}>
          <section className="card shadow-sm mb-4" aria-labelledby="titulo-datos-mascota">
            <div className="card-body">
              <h2 id="titulo-datos-mascota" className="h5">Datos del paciente</h2>
              <dl className="mb-0">
                <dt>Dueño</dt>
                <dd>{mascota.duenoNombre}</dd>
                <dt>Especie y raza</dt>
                <dd>{mascota.especie}{mascota.raza ? ` · ${mascota.raza}` : ''}</dd>
                <dt>Sexo</dt>
                <dd>{mascota.sexo}</dd>
                <dt>Nacimiento</dt>
                <dd>{mascota.fechaNacimiento ? formatoFecha(mascota.fechaNacimiento) : '—'}</dd>
                <dt>Peso</dt>
                <dd>{mascota.peso ? `${mascota.peso} kg` : '—'}</dd>
                <dt>Paciente desde</dt>
                <dd>{formatoFecha(mascota.fechaRegistro)}</dd>
              </dl>
              {!mascota.activa && <span className="badge bg-secondary mt-2">Ficha inactiva</span>}
            </div>
          </section>

          <section className="card shadow-sm" aria-labelledby="titulo-citas-mascota">
            <div className="card-body">
              <h2 id="titulo-citas-mascota" className="h5">Citas</h2>
              {citas.length === 0 ? (
                <p className="text-muted small mb-0">Sin citas registradas.</p>
              ) : (
                <ul className="list-unstyled mb-0">
                  {citas.map((c) => (
                    <li key={c.id} className="d-flex justify-content-between align-items-center border-bottom py-2 gap-2">
                      <Link to={`/cita/${c.id}`} className="small">{c.fecha} {c.hora} · {c.servicio}</Link>
                      <EtiquetaEstadoCita estado={c.estado}/>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </Col>
        <Col xs={12} lg={8}>
          <HistorialClinico atenciones={atenciones} vacunas={vacunas} hoy={hoyISO()}/>
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
