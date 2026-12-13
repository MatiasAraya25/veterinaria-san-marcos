import {useEffect, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import PlantillaPublica from '../components/templates/PlantillaPublica';
import FormularioSolicitudCita from '../components/organisms/FormularioSolicitudCita';
import {useCitas} from '../context/CitasContext';
import {useServicios} from '../context/ServiciosContext';
import {obtenerMensajeError} from '../services/api';
import {obtenerHorasLibres} from '../services/citaService';
import {listarMisMascotas} from '../services/mascotaService';

function SolicitarCita() {
    const {crear} = useCitas();
    const {servicios, cargando, error: errorServicios} = useServicios();
    const {codigo} = useParams();
    const navegar = useNavigate();
    const [mascotas, setMascotas] = useState([]);
    const [cargandoMascotas, setCargandoMascotas] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [ocupado, setOcupado] = useState(false);

    useEffect(() => {
        let activo = true;
        listarMisMascotas()
            .then((datos) => { if (activo) setMascotas(datos); })
            .catch((e) => { if (activo) setError(obtenerMensajeError(e)); })
            .finally(() => { if (activo) setCargandoMascotas(false); });
        return () => { activo = false; };
    }, []);

    async function manejarEnvio(dto) {
        setError('');
        setOcupado(false);
        setEnviando(true);
        try {
            const nueva = await crear(dto);
            navegar(`/cita/${nueva.id}`);
        } catch (e) {
            setOcupado(e.response?.status === 409);
            setError(obtenerMensajeError(e));
        } finally {
            setEnviando(false);
        }
    }

    const activas = mascotas.filter((m) => m.activa);

    return (
        <PlantillaPublica>
            <h1 className="mb-4">Solicitar cita</h1>
            <p className="text-muted">
                Elige a tu mascota, el servicio y una de las horas libres. La recepción confirmará tu solicitud.
            </p>
            {error && (
                <div className="alert alert-danger" role="alert">
                    {ocupado && <strong className="d-block">No se creó la cita.</strong>}
                    {error}
                </div>
            )}
            {errorServicios && <div className="alert alert-danger">{errorServicios}</div>}

            {cargando || cargandoMascotas ? (
                <p role="status">Cargando datos...</p>
            ) : activas.length === 0 ? (
                <div className="alert alert-info">
                    <p className="mb-2">Para pedir una cita primero registra a tu mascota.</p>
                    <Link to="/mis-mascotas" className="btn btn-primary">Registrar mascota</Link>
                </div>
            ) : (
                <FormularioSolicitudCita
                    servicios={servicios}
                    mascotas={mascotas}
                    codigoInicial={codigo}
                    obtenerHoras={obtenerHorasLibres}
                    enviando={enviando}
                    onEnviar={manejarEnvio}
                />
            )}
        </PlantillaPublica>
    );
}

export default SolicitarCita;
