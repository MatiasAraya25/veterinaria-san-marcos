import { Row, Col } from 'react-bootstrap'
import PlantillaPublica from '../components/templates/PlantillaPublica'
import MapaClinica from '../components/organisms/MapaClinica'
import { clinica } from '../data/clinica'
import { useTituloPagina } from '../hooks/useTituloPagina'

const VALORES = [
  { titulo: 'Atención cercana', texto: 'Conocemos a cada paciente por su nombre y mantenemos su historial al día.' },
  { titulo: 'Medicina preventiva', texto: 'Vacunas, desparasitación y controles para evitar enfermedades antes de que aparezcan.' },
  { titulo: 'Transparencia', texto: 'Precios publicados y presupuesto claro antes de cada procedimiento.' },
]

export default function Nosotros() {
  useTituloPagina('Nosotros')

  return (
    <PlantillaPublica>
      <h1 className="mb-3">Nosotros</h1>
      <Row className="g-4">
        <Col xs={12} lg={7}>
          <section aria-labelledby="titulo-historia">
            <h2 id="titulo-historia" className="h4">Nuestra historia</h2>
            <p>
              {clinica.nombre} atiende a perros, gatos, aves y conejos en Rancagua. Partimos como una consulta
              de barrio y hoy contamos con pabellón de cirugía menor, laboratorio y un equipo de recepción que
              coordina las citas en línea para que no tengas que esperar.
            </p>
            <p>
              Nuestro objetivo es que cada dueño tenga a mano la información de su mascota: sus citas, su
              historial clínico, sus vacunas y los avisos antes de cada vencimiento.
            </p>
          </section>

          <section aria-labelledby="titulo-valores" className="mt-4">
            <h2 id="titulo-valores" className="h4">Lo que nos mueve</h2>
            <Row className="g-3">
              {VALORES.map((v) => (
                <Col key={v.titulo} xs={12} md={4}>
                  <article className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h3 className="h6 card-title">{v.titulo}</h3>
                      <p className="card-text small mb-0">{v.texto}</p>
                    </div>
                  </article>
                </Col>
              ))}
            </Row>
          </section>

          <section aria-labelledby="titulo-horario" className="mt-4">
            <h2 id="titulo-horario" className="h4">Horario de atención</h2>
            <table className="table table-sm w-auto">
              <tbody>
                {clinica.horario.map((h) => (
                  <tr key={h.dias}>
                    <th scope="row">{h.dias}</th>
                    <td>{h.horas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </Col>
        <Col xs={12} lg={5}>
          <MapaClinica/>
        </Col>
      </Row>
    </PlantillaPublica>
  )
}
