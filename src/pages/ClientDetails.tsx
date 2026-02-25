import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useClientStore } from '../store/clientStore';
import { usePipelineStore } from '../store/pipelineStore';
import { useActivityStore } from '../store/activityStore';
import {
    ArrowLeft,
    Mail,
    Phone,
    Building2,
    Calendar,
    Briefcase,
    CheckCircle2,
    Clock,
    Edit,
    DollarSign
} from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function ClientDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const client = useClientStore(state => state.clients.find(c => c.id === id));
    const deals = usePipelineStore(state => state.deals.filter(d => client && d.clientName === client.company));
    const tasks = useActivityStore(state => state.tasks.filter(t => client && t.relatedTo === client.company));

    const [activeTab, setActiveTab] = useState<'info' | 'activity' | 'deals'>('info');

    if (!client) {
        return (
            <div className="p-8 flex flex-col items-center justify-center h-full">
                <h2 className="text-2xl font-bold mb-4">Cliente no encontrado</h2>
                <button onClick={() => navigate('/clientes')} className="text-primary hover:underline">
                    Volver al directorio
                </button>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Activo': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'Prospecto': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            case 'Inactivo': return 'bg-muted text-muted-foreground border-border';
            default: return 'bg-muted text-foreground';
        }
    };

    return (
        <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-500">
            {/* Header */}
            <div className="bg-card border-b border-border p-8 flex-shrink-0">
                <div className="max-w-5xl mx-auto">
                    <button
                        onClick={() => navigate('/clientes')}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                    >
                        <ArrowLeft size={16} /> Volver a clientes
                    </button>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl border border-primary/20">
                                {client.name.charAt(0)}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                                    {client.name}
                                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border text-sm align-middle", getStatusColor(client.status))}>
                                        {client.status}
                                    </span>
                                </h1>
                                <p className="text-muted-foreground flex items-center gap-2 mt-1">
                                    <Building2 size={16} /> {client.company}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3 w-full md:w-auto">
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-lg font-medium transition-colors border border-border">
                                <Edit size={16} /> Editar
                            </button>
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-medium transition-colors">
                                <Mail size={16} /> Enviar Mensaje
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">

                    {/* Left Sidebar Info */}
                    <div className="w-full lg:w-80 flex-shrink-0 space-y-6">
                        {/* Contact Details Card */}
                        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Detalles de Contacto</h3>
                            <div className="space-y-4 text-sm">
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Mail size={16} className="text-primary/60" />
                                    <span className="text-foreground">{client.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Phone size={16} className="text-primary/60" />
                                    <span className="text-foreground">{client.phone}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Calendar size={16} className="text-primary/60" />
                                    <span className="text-foreground">Último contacto: {format(new Date(client.lastContact), "d 'de' MMMM, yyyy", { locale: es })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                            <h3 className="font-semibold text-lg mb-4">Métricas</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">Valor Total del Cliente</p>
                                    <p className="text-2xl font-bold text-foreground mt-1 flex items-center gap-1">
                                        <DollarSign size={20} className="text-primary" />
                                        {client.value.toLocaleString()}
                                    </p>
                                </div>
                                <div className="h-px bg-border my-2"></div>
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">Negocios</p>
                                        <p className="font-semibold text-lg">{deals.length}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-1">Tareas</p>
                                        <p className="font-semibold text-lg">{tasks.length}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Main Area (Tabs) */}
                    <div className="flex-1 flex flex-col min-w-0">
                        {/* Tab Navigation */}
                        <div className="flex border-b border-border mb-6">
                            <button
                                onClick={() => setActiveTab('info')}
                                className={cn(
                                    "px-6 py-3 font-medium text-sm border-b-2 transition-colors",
                                    activeTab === 'info' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Información
                            </button>
                            <button
                                onClick={() => setActiveTab('activity')}
                                className={cn(
                                    "px-6 py-3 font-medium text-sm border-b-2 transition-colors",
                                    activeTab === 'activity' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Actividad y Notas
                            </button>
                            <button
                                onClick={() => setActiveTab('deals')}
                                className={cn(
                                    "px-6 py-3 font-medium text-sm border-b-2 transition-colors",
                                    activeTab === 'deals' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Oportunidades
                            </button>
                        </div>

                        {/* Tab Content */}
                        <div className="flex-1 bg-card border border-border rounded-xl shadow-sm p-6">

                            {/* INFO TAB */}
                            {activeTab === 'info' && (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-semibold mb-2">Sobre {client.company}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {client.company} es una empresa asociada enfocada en el sector tecnológico. Se dedican a ofrecer servicios de innovación. Este perfil reúne todo su historial y puntos de contacto para centralizar la comunicación.
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
                                        <div>
                                            <h4 className="font-medium text-sm mb-1 text-muted-foreground">Origen del Lead</h4>
                                            <p>Campaña Orgánica Web</p>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-sm mb-1 text-muted-foreground">Industria</h4>
                                            <p>Tecnología y Software</p>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-sm mb-1 text-muted-foreground">Responsable Cuenta</h4>
                                            <p className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-full bg-primary/20 text-xs flex items-center justify-center text-primary font-bold">DA</span>
                                                Diego A.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ACTIVITY TAB */}
                            {activeTab === 'activity' && (
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="text"
                                            placeholder="Añadir una nota rápida..."
                                            className="flex-1 bg-muted/50 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                                        />
                                        <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                                            Guardar
                                        </button>
                                    </div>

                                    <div className="space-y-4 pt-4 relative before:absolute before:inset-y-0 before:left-4 before:w-px before:bg-border before:mt-6">
                                        {tasks.length > 0 ? tasks.map(task => (
                                            <div key={task.id} className="relative pl-12">
                                                <div className={cn("absolute left-2.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2", task.completed ? "bg-emerald-500 border-emerald-500" : "bg-background border-primary")}></div>
                                                <div className="bg-muted/30 border border-border rounded-lg p-4">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h4 className={cn("font-medium text-sm", task.completed && "line-through text-muted-foreground")}>{task.title}</h4>
                                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                            <Clock size={12} /> {format(new Date(task.dueDate), "MMM d", { locale: es })}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground mt-1">Tipo: {task.type} • Prioridad: {task.priority}</p>
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="pl-12 text-sm text-muted-foreground py-4">
                                                No hay historial de actividades para este cliente todavía.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* DEALS TAB */}
                            {activeTab === 'deals' && (
                                <div className="space-y-4">
                                    {deals.length > 0 ? deals.map(deal => (
                                        <div key={deal.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                                    <Briefcase size={20} />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-sm">{deal.title}</h4>
                                                    <p className="text-xs text-muted-foreground mt-0.5">Etapa: {deal.status}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-sm flex items-center justify-end gap-1">
                                                    <DollarSign size={14} className="text-muted-foreground" />
                                                    {deal.value.toLocaleString()}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{deal.probability}% Probabilidad</p>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="text-center py-12 border border-dashed border-border rounded-lg">
                                            <Briefcase size={32} className="mx-auto text-muted-foreground mb-3" />
                                            <h4 className="font-medium text-foreground">Sin oportunidades</h4>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Este cliente aún no tiene deals/oportunidades asociadas.
                                            </p>
                                            <button className="mt-4 text-sm font-medium text-primary hover:underline">
                                                Crear nueva oportunidad
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
