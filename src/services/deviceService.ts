import api from '../api/axiosConfig';
import type { Device, DeviceInDto } from '../types';

export const getAllDevices = async (): Promise<Device[]> => {
    const response = await api.get('/devices');
    return response.data;
};

export const getDeviceById = async (id: number): Promise<Device> => {
    const response = await api.get(`/devices/${id}`);
    return response.data;
};

export const createDevice = async (device: DeviceInDto): Promise<Device> => {
    const response = await api.post('/devices', device);
    return response.data;
};

export const updateDevice = async (id: number, device: DeviceInDto): Promise<Device> => {
    const response = await api.put(`/devices/${id}`, device);
    return response.data;
};

export const deleteDevice = async (id: number): Promise<void> => {
    await api.delete(`/devices/${id}`);
};
