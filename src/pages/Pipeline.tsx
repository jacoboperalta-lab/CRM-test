import { useState, type FormEvent } from 'react';
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { Plus, MoreHorizontal, Calendar, DollarSign } from 'lucide-react';
import { usePipelineStore, type DealStatus, type Deal } from '../store/pipelineStore';
import { Modal } from '../components/Modal';

const COLUMNS: { id: DealStatus; title: string; color: string }[] = [
    { id: 'Prospecto', title: 'Prospectos', color: 'border-slate-500' },
    { id: 'Calificado', title: 'Calificados', color: 'border-blue-500' },
    { id: 'Propuesta', title: 'Propuesta Enviada', color: 'border-amber-500' },
    { id: 'Ganado', title: 'Ganados', color: 'border-emerald-500' },
    { id: 'Perdido', title: 'Perdidos', color: 'border-red-500' },
];

export default function Pipeline() {
    const { deals, updateDealStatus, addDeal } = usePipelineStore();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddDeal = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        addDeal({
            id: Date.now().toString(),
            title: formData.get('title') as string,
            clientName: formData.get('clientName') as string,
            value: Number(formData.get('value')) || 0,
            status: formData.get('status') as DealStatus,
            probability: Number(formData.get('probability')) || 50,
            expectedDate: formData.get('expectedDate') as string,
        });

        setIsModalOpen(false);
    };

    const handleDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        // Si se suelta en la misma columna y misma posición, no hacemos nada
        if (destination.droppableId === source.droppableId && destination.index === source.index) {
            return;
        }

        const newStatus = destination.droppableId as DealStatus;
        updateDealStatus(draggableId, newStatus);
    };

    const getDealsByStatus = (status: DealStatus) => deals.filter(deal => deal.status === status);

    const calculateTotal = (columnDeals: Deal[]) => {
        return columnDeals.reduce((sum, deal) => sum + deal.value, 0);
    };

    return (
        <div className="p-8 h-full flex flex-col animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pipeline de Ventas</h1>
                    <p className="text-muted-foreground mt-1">
                        Gestiona tus oportunidades comerciales arrastrando y soltando cards.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus size={18} />
                    Nueva Oportunidad
                </button>
            </div>

            <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
                <DragDropContext onDragEnd={handleDragEnd}>
                    <div className="flex gap-6 h-full min-w-max">
                        {COLUMNS.map((column) => {
                            const columnDeals = getDealsByStatus(column.id);
                            return (
                                <div key={column.id} className="w-80 flex flex-col flex-shrink-0 bg-muted/30 rounded-xl border border-border">
                                    {/* Column Header */}
                                    <div className={`p-4 border-t-4 rounded-t-xl ${column.color}`}>
                                        <div className="flex justify-between items-start mb-1 gap-2">
                                            <h3 className="font-semibold break-words leading-tight">{column.title}</h3>
                                            <span className="bg-background px-2 py-0.5 rounded-full text-xs font-medium border border-border">
                                                {columnDeals.length}
                                            </span>
                                        </div>
                                        <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                                            <DollarSign size={14} />
                                            {calculateTotal(columnDeals).toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Droppable Area */}
                                    <Droppable droppableId={column.id}>
                                        {(provided, snapshot) => (
                                            <div
                                                {...provided.droppableProps}
                                                ref={provided.innerRef}
                                                className={`flex-1 overflow-y-auto p-3 space-y-3 transition-colors ${snapshot.isDraggingOver ? 'bg-muted/50' : ''
                                                    }`}
                                            >
                                                {columnDeals.map((deal, index) => (
                                                    <Draggable key={deal.id} draggableId={deal.id} index={index}>
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                className={`bg-card p-4 rounded-lg border shadow-sm cursor-grab active:cursor-grabbing transition-all ${snapshot.isDragging ? 'shadow-lg ring-2 ring-primary/20 scale-[1.02]' : 'border-border hover:border-primary/50'
                                                                    }`}
                                                            >
                                                                <div className="flex justify-between items-start mb-2">
                                                                    <h4 className="font-semibold text-sm line-clamp-2 leading-tight">
                                                                        {deal.title}
                                                                    </h4>
                                                                    <button className="text-muted-foreground hover:text-foreground">
                                                                        <MoreHorizontal size={16} />
                                                                    </button>
                                                                </div>
                                                                <p className="text-xs text-muted-foreground mb-4">{deal.clientName}</p>

                                                                <div className="flex justify-between items-center text-xs">
                                                                    <span className="font-medium bg-primary/10 text-primary px-2 py-1 rounded-md flex items-center gap-1">
                                                                        <DollarSign size={12} />
                                                                        {deal.value.toLocaleString()}
                                                                    </span>
                                                                    <span className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md text-muted-foreground">
                                                                        <Calendar size={12} />
                                                                        {new Date(deal.expectedDate).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            );
                        })}
                    </div>
                </DragDropContext>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Añadir Nueva Oportunidad">
                <form onSubmit={handleAddDeal} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Título de la Oportunidad</label>
                        <input name="title" required placeholder="Ej. Implementación ERP" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Nombre del Cliente / Empresa</label>
                        <input name="clientName" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Valor Estimado ($)</label>
                            <input name="value" type="number" required defaultValue="0" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Probabilidad (%)</label>
                            <input name="probability" type="number" min="0" max="100" defaultValue="50" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Etapa Actual</label>
                            <select name="status" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
                                <option value="Prospecto">Prospecto</option>
                                <option value="Calificado">Calificado</option>
                                <option value="Propuesta">Propuesta</option>
                                <option value="Ganado">Ganado</option>
                                <option value="Perdido">Perdido</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Fecha de Cierre (Esperada)</label>
                            <input name="expectedDate" type="date" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                            Guardar Oportunidad
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
