import api from '../api/axiosConfig';
import type { Repair, RepairInDto } from '../types';

export const getAllRepairs = async (): Promise<Repair[]> => {
    const response = await api.get('/repairs');
    return response.data;
};

export const getRepairById = async (id: number): Promise<Repair> => {
    const response = await api.get(`/repairs/${id}`);
    return response.data;
};

export const createRepair = async (repair: RepairInDto): Promise<Repair> => {
    const response = await api.post('/repairs', repair);
    return response.data;
};

export const updateRepair = async (id: number, repair: RepairInDto): Promise<Repair> => {
    const response = await api.put(`/repairs/${id}`, repair);
    return response.data;
};

export const deleteRepair = async (id: number): Promise<void> => {
    await api.delete(`/repairs/${id}`);
};
