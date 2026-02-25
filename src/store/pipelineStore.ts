import { create } from 'zustand';

export type DealStatus = 'Prospecto' | 'Calificado' | 'Propuesta' | 'Ganado' | 'Perdido';

export interface Deal {
    id: string;
    title: string;
    clientName: string;
    value: number;
    status: DealStatus;
    probability: number;
    expectedDate: string;
}

interface PipelineStore {
    deals: Deal[];
    setDeals: (deals: Deal[]) => void;
    addDeal: (deal: Deal) => void;
    updateDealStatus: (id: string, newStatus: DealStatus) => void;
}

const initialDeals: Deal[] = [
    { id: '1', title: 'Rediseño Web', clientName: 'Tech Solutions SL', value: 12000, status: 'Calificado', probability: 60, expectedDate: '2024-03-15' },
    { id: '2', title: 'Consultoría Cloud', clientName: 'Innovación y Desarrollo', value: 5000, status: 'Prospecto', probability: 20, expectedDate: '2024-04-01' },
    { id: '3', title: 'App Móvil iOS', clientName: 'Consultoría Global', value: 25000, status: 'Propuesta', probability: 80, expectedDate: '2024-03-05' },
    { id: '4', title: 'Auditoría SEO', clientName: 'Marketing Digital Pro', value: 3500, status: 'Prospecto', probability: 40, expectedDate: '2024-03-20' },
    { id: '5', title: 'Migración CRM', clientName: 'Tech Solutions SL', value: 8500, status: 'Ganado', probability: 100, expectedDate: '2024-02-28' },
];

export const usePipelineStore = create<PipelineStore>((set) => ({
    deals: initialDeals,
    setDeals: (deals) => set({ deals }),
    addDeal: (deal) => set((state) => ({ deals: [...state.deals, deal] })),
    updateDealStatus: (id, newStatus) => set((state) => ({
        deals: state.deals.map(deal => deal.id === id ? { ...deal, status: newStatus } : deal)
    }))
}));
