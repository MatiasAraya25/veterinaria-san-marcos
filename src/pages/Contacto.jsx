import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import FormularioContacto from '../components/organisms/FormularioContacto'
import MapaClinica from '../components/organisms/MapaClinica'
import { clinica } from '../data/clinica'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Contacto() {
  const [enviado, setEnviado] = useState(null)

  useTituloPagina('Contacto')

  return (
    <PlantillaPublica>
      <h1 className="mb-3">Contacto</h1>
      <Row className="g-4">
        <Col xs={12} lg={6}>
          <section className="card shadow-sm" aria-labelledby="titulo-formulario">
            <div className="card-body">
              <h2 id="titulo-formulario" className="h5 mb-3">Escríbenos</h2>
              {enviado && (
                <div className="alert alert-success" role="status">
                  Gracias, {enviado.nombre}. Recibimos tu mensaje y te responderemos a {enviado.email}.
                </div>
              )}
              <FormularioContacto onEnviar={setEnviado}/>
            </div>
          </section>
          <address className="mt-3 small">
            <strong>{clinica.nombre}</strong><br/>
            {clinica.direccion}<br/>
            Teléfono: <a href={`tel:${clinica.telefono.replace(/\s/g, '')}`}>{clinica.telefono}</a><br/>
            Correo: <a href={`mailto:${clinica.correo}`}>{clinica.correo}</a>
          </address>
        </Col>
        <Col xs={12} lg={6}>
          <MapaClinica/>
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
