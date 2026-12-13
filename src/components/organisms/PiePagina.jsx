import { clinica } from '../../data/clinica';

const ANIO = new Date().getFullYear();

const ENLACES = [
  { ruta: '/servicios', texto: 'Servicios' },
  { ruta: '/nosotros', texto: 'Nosotros' },
  { ruta: '/blog', texto: 'Blog' },
  { ruta: '/contacto', texto: 'Contacto' },
];

function PiePagina({ onNavegar }) {
  function ir(evento, ruta) {
    if (!onNavegar) return;
    evento.preventDefault();
    onNavegar(ruta);
  }

  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row g-3 text-center text-md-start">
          <div className="col-12 col-md-4">
            <p className="mb-1 fw-bold">{clinica.nombre}</p>
            <p className="mb-1 small">{clinica.direccion}</p>
            <p className="mb-0 small">{clinica.telefono} · {clinica.correo}</p>
          </div>
          <div className="col-12 col-md-4">
            <p className="mb-1 fw-bold">Horario</p>
            {clinica.horario.map((h) => (
              <p key={h.dias} className="mb-0 small">{h.dias}: {h.horas}</p>
            ))}
          </div>
          <nav className="col-12 col-md-4" aria-label="Enlaces del pie de página">
            <p className="mb-1 fw-bold">Enlaces</p>
            <ul className="list-unstyled small mb-0">
              {ENLACES.map((enlace) => (
                <li key={enlace.ruta}>
                  <a className="link-light" href={enlace.ruta} onClick={(evento) => ir(evento, enlace.ruta)}>{enlace.texto}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mb-0 small text-center mt-3">
          © {ANIO} {clinica.nombre}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default PiePagina;
