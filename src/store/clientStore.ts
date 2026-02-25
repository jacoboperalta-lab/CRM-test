import { create } from 'zustand';

export type ClientStatus = 'Activo' | 'Inactivo' | 'Prospecto';

export interface Client {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    status: ClientStatus;
    lastContact: string;
    value: number;
}

interface ClientStore {
    clients: Client[];
    setClients: (clients: Client[]) => void;
    addClient: (client: Client) => void;
    updateClient: (id: string, client: Partial<Client>) => void;
    deleteClient: (id: string) => void;
}

// Mock Data Inicial
const initialClients: Client[] = [
    {
        id: "1",
        name: "Ana García",
        company: "Tech Solutions SL",
        email: "ana@techsolutions.com",
        phone: "+34 600 123 456",
        status: "Activo",
        lastContact: "2024-02-20",
        value: 15000
    },
    {
        id: "2",
        name: "Carlos Ruiz",
        company: "Innovación y Desarrollo",
        email: "carlos@innova.dev",
        phone: "+34 611 222 333",
        status: "Prospecto",
        lastContact: "2024-02-23",
        value: 5000
    },
    {
        id: "3",
        name: "Laura Martínez",
        company: "Consultoría Global",
        email: "laura.m@consultoria.com",
        phone: "+34 622 456 789",
        status: "Activo",
        lastContact: "2024-02-25",
        value: 8500
    },
    {
        id: "4",
        name: "Javier López",
        company: "Construcciones Modernas",
        email: "jlopez@construcciones.com",
        phone: "+34 633 987 654",
        status: "Inactivo",
        lastContact: "2023-11-15",
        value: 0
    }
];

export const useClientStore = create<ClientStore>((set) => ({
    clients: initialClients,
    setClients: (clients) => set({ clients }),
    addClient: (client) => set((state) => ({ clients: [...state.clients, client] })),
    updateClient: (id, updatedFields) => set((state) => ({
        clients: state.clients.map(c => c.id === id ? { ...c, ...updatedFields } : c)
    })),
    deleteClient: (id) => set((state) => ({
        clients: state.clients.filter(c => c.id !== id)
    }))
}));
