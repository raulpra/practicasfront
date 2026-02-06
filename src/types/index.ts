export interface Device {
    id: number;
    brand: string;
    model: string;
    purchaseYear: number;
    acquisitionDate: string;
    recycled: boolean;
}

export interface DeviceInDto {
    brand: string;
    model: string;
    purchaseYear: number;
    acquisitionDate: string;
    recycled: boolean;
}

export interface Repair {
    id: number;
    technicianName: string;
    cost: number;
    entryDate: string;
    warranty: boolean;
    status: string;
    deviceId: number;
}

export interface RepairInDto {
    technicianName: string;
    cost: number;
    entryDate: string;
    warranty: boolean;
    status: string;
    deviceId: number;
}
