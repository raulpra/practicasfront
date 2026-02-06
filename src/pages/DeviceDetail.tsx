import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Device } from '../types';
import { getDeviceById } from '../services/deviceService';

const DeviceDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [device, setDevice] = useState<Device | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            fetchDevice(parseInt(id));
        }
    }, [id]);

    const fetchDevice = async (deviceId: number) => {
        try {
            const data = await getDeviceById(deviceId);
            setDevice(data);
            setLoading(false);
        } catch (err) {
            setError('Error al cargar el dispositivo');
            setLoading(false);
        }
    };

    if (loading) return <div>Cargando...</div>;
    if (error) return <div>{error}</div>;
    if (!device) return <div>No encontrado</div>;

    return (
        <div className="card">
            <h1>{device.brand} {device.model}</h1>
            <div style={{ marginBottom: '20px' }}>
                <p><strong>ID:</strong> {device.id}</p>
                <p><strong>Año de Compra:</strong> {device.purchaseYear}</p>
                <p><strong>Fecha Adquisición:</strong> {device.acquisitionDate}</p>
                <p><strong>Reciclado:</strong> {device.recycled ? 'Sí' : 'No'}</p>
            </div>

            <Link to="/" className="btn btn-primary">Volver al listado</Link>
        </div>
    );
};

export default DeviceDetail;
