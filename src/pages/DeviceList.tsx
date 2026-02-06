import React, { useEffect, useState } from 'react';
import type { Device } from '../types';
import { getAllDevices } from '../services/deviceService';
import { Link } from 'react-router-dom';

const DeviceList: React.FC = () => {
    const [devices, setDevices] = useState<Device[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDevices();
    }, []);

    const fetchDevices = async () => {
        try {
            const data = await getAllDevices();
            setDevices(data);
            setLoading(false);
        } catch (err) {
            setError('Error al cargar dispositivos');
            setLoading(false);
        }
    };

    if (loading) return <div>Cargando...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>Listado de Dispositivos</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {devices.map(device => (
                    <div key={device.id} className="card">
                        <h3>{device.brand} {device.model}</h3>
                        <p>Año: {device.purchaseYear}</p>
                        <p>Estado: {device.recycled ? '♻️ Reciclado' : 'En uso'}</p>
                        <Link to={`/devices/${device.id}`} className="btn btn-primary">Ver Detalles</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DeviceList;
