import { create } from 'zustand';

export type TaskPriority = 'Alta' | 'Media' | 'Baja';
export type TaskType = 'Llamada' | 'Email' | 'Reunión' | 'Demo' | 'Seguimiento';

export interface ActivityTask {
    id: string;
    title: string;
    type: TaskType;
    relatedTo: string; // client or deal name
    dueDate: string;
    priority: TaskPriority;
    completed: boolean;
}

interface ActivityStore {
    tasks: ActivityTask[];
    setTasks: (tasks: ActivityTask[]) => void;
    addTask: (task: ActivityTask) => void;
    toggleTaskCompletion: (id: string) => void;
}

const initialTasks: ActivityTask[] = [
    { id: '1', title: 'Llamada de seguimiento propuesta', type: 'Llamada', relatedTo: 'Consultoría Global', dueDate: new Date().toISOString().split('T')[0], priority: 'Alta', completed: false },
    { id: '2', title: 'Enviar presentación de servicios', type: 'Email', relatedTo: 'Innovación y Desarrollo', dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], priority: 'Media', completed: false },
    { id: '3', title: 'Demo de producto nuevo', type: 'Reunión', relatedTo: 'Tech Solutions SL', dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], priority: 'Alta', completed: false },
    { id: '4', title: 'Revisión contrato final', type: 'Reunión', relatedTo: 'Tech Solutions SL', dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], priority: 'Alta', completed: true },
];

export const useActivityStore = create<ActivityStore>((set) => ({
    tasks: initialTasks,
    setTasks: (tasks) => set({ tasks }),
    addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
    toggleTaskCompletion: (id) => set((state) => ({
        tasks: state.tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        )
    }))
}));
