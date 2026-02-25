import { useState, type FormEvent } from 'react';
import {
    CheckCircle2,
    Circle,
    PhoneCall,
    Mail,
    Video,
    Presentation,
    RefreshCcw,
    Calendar as CalendarIcon,
    Plus
} from 'lucide-react';
import { useActivityStore, type TaskPriority, type TaskType } from '../store/activityStore';
import { cn } from '../lib/utils';
import { format, isPast, isToday, isTomorrow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Modal } from '../components/Modal';

export default function Activities() {
    const { tasks, toggleTaskCompletion, addTask } = useActivityStore();
    const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('pending');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddTask = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        addTask({
            id: Date.now().toString(),
            title: formData.get('title') as string,
            type: formData.get('type') as TaskType,
            relatedTo: formData.get('relatedTo') as string,
            dueDate: formData.get('dueDate') as string,
            priority: formData.get('priority') as TaskPriority,
            completed: false,
        });

        setIsModalOpen(false);
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    const getTaskIcon = (type: string) => {
        switch (type) {
            case 'Llamada': return <PhoneCall size={16} className="text-blue-500" />;
            case 'Email': return <Mail size={16} className="text-emerald-500" />;
            case 'Reunión': return <Video size={16} className="text-purple-500" />;
            case 'Demo': return <Presentation size={16} className="text-amber-500" />;
            default: return <RefreshCcw size={16} className="text-slate-500" />;
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'Alta': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'Media': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
            case 'Baja': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
            default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
        }
    };

    const formatDueDate = (dateString: string) => {
        const date = new Date(dateString);
        if (isToday(date)) return 'Hoy';
        if (isTomorrow(date)) return 'Mañana';
        return format(date, "d 'de' MMM", { locale: es });
    };

    const getDateColor = (dateString: string, completed: boolean) => {
        if (completed) return 'text-muted-foreground';
        const date = new Date(dateString);
        if (isPast(date) && !isToday(date)) return 'text-red-500 font-medium';
        if (isToday(date)) return 'text-amber-500 font-medium';
        return 'text-muted-foreground';
    };

    return (
        <div className="p-8 h-full flex flex-col animate-in fade-in duration-500 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Actividades y Tareas</h1>
                    <p className="text-muted-foreground mt-1">
                        Gestiona tus seguimientos, llamadas y reuniones programadas.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus size={18} />
                    Nueva Tarea
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-border flex justify-between items-center gap-4 bg-muted/30">
                    <div className="flex bg-muted p-1 rounded-lg">
                        <button
                            onClick={() => setFilter('all')}
                            className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors", filter === 'all' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            Todas
                        </button>
                        <button
                            onClick={() => setFilter('pending')}
                            className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors", filter === 'pending' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            Pendientes
                        </button>
                        <button
                            onClick={() => setFilter('completed')}
                            className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-colors", filter === 'completed' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                        >
                            Completadas
                        </button>
                    </div>

                    <div className="text-sm text-muted-foreground hidden sm:block">
                        {filteredTasks.length} tareas
                    </div>
                </div>

                {/* Task List */}
                <div className="flex-1 overflow-y-auto p-2">
                    {filteredTasks.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                                <CheckCircle2 size={32} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">¡Todo al día!</h3>
                                <p className="text-muted-foreground max-w-sm mt-1">
                                    No tienes tareas en esta vista. Disfruta de tu tiempo o crea una nueva tarea para continuar.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredTasks.map(task => (
                                <div
                                    key={task.id}
                                    className={cn(
                                        "flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors group",
                                        task.completed && "opacity-60"
                                    )}
                                >
                                    <button
                                        onClick={() => toggleTaskCompletion(task.id)}
                                        className={cn(
                                            "flex-shrink-0 text-muted-foreground hover:text-primary transition-colors",
                                            task.completed && "text-primary"
                                        )}
                                    >
                                        {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                    </button>

                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center shadow-sm">
                                        {getTaskIcon(task.type)}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className={cn(
                                            "text-sm font-semibold truncate transition-all",
                                            task.completed && "line-through text-muted-foreground"
                                        )}>
                                            {task.title}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                            <span className="font-medium text-foreground">{task.relatedTo}</span>
                                            <span>•</span>
                                            <span>{task.type}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 flex-shrink-0">
                                        <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", getPriorityColor(task.priority))}>
                                            {task.priority}
                                        </span>
                                        <div className={cn("flex items-center gap-1.5 text-sm w-24 justify-end", getDateColor(task.dueDate, task.completed))}>
                                            <CalendarIcon size={14} />
                                            {formatDueDate(task.dueDate)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Añadir Nueva Tarea">
                <form onSubmit={handleAddTask} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Descripción de la Tarea</label>
                        <input name="title" required placeholder="Ej. Llamar a cliente para seguimiento..." className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Relacionado con (Cliente / Deal)</label>
                        <input name="relatedTo" required placeholder="Nombre empresa" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Tipo</label>
                            <select name="type" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
                                <option value="Llamada">Llamada</option>
                                <option value="Email">Email</option>
                                <option value="Reunión">Reunión</option>
                                <option value="Demo">Demo</option>
                                <option value="Seguimiento">Seguimiento</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Prioridad</label>
                            <select name="priority" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
                                <option value="Baja">Baja</option>
                                <option value="Media">Media</option>
                                <option value="Alta">Alta</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Fecha Límite</label>
                        <input name="dueDate" type="date" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                            Guardar Tarea
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
