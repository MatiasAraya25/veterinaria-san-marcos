import {useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import FormularioSolicitudCita from '../components/organisms/FormularioSolicitudCita';
import {useCitas} from '../context/CitasContext';
import {useServicios} from '../context/ServiciosContext';
import {obtenerMensajeError} from '../services/api';

function SolicitarCita() {
    const {crear} = useCitas();
    const {servicios, cargando, error: errorServicios} = useServicios();
    const {codigo} = useParams();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    async function manejarEnvio(dto) {
        setError('');
        try {
            const nueva = await crear(dto);
            navigate(`/cita/${nueva.id}`);
        } catch (e) {
            setError(obtenerMensajeError(e));
        }
    }

    return (
        <PlantillaPublica>
            <h1 className="mb-4">Solicitar cita</h1>
            <p className="text-muted">
                Completa los datos para enviar tu solicitud a la veterinaria.
            </p>
            {error && <div className="alert alert-danger">{error}</div>}
            {errorServicios && <div className="alert alert-danger">{errorServicios}</div>}

            {cargando ? (
                <p role="status">Cargando servicios...</p>
            ) : (
                <FormularioSolicitudCita
                    servicios={servicios}
                    codigoInicial={codigo}
                    onEnviar={manejarEnvio}
                />
            )}
        </PlantillaPublica>
    );
}

export default SolicitarCita;
