import { useState, type FormEvent } from 'react';
import { Save, Zap, Bell, Shield, User, Webhook, Mail, Plus } from 'lucide-react';
import { Modal } from '../components/Modal';

interface AutomationRule {
    id: string;
    name: string;
    description: string;
    active: boolean;
    icon: any;
}

const initialRules: AutomationRule[] = [
    { id: '1', name: 'Asignación Automática', description: 'Asigna nuevos leads al agente con menos carga de trabajo.', active: true, icon: User },
    { id: '2', name: 'Email de Bienvenida', description: 'Envía un correo de bienvenida cuando un prospecto pasa a "Calificado".', active: false, icon: Mail },
    { id: '3', name: 'Alerta de Inactividad', description: 'Notifica si un "Deal" no tiene actividad en más de 7 días.', active: true, icon: Bell },
    { id: '4', name: 'Sincronización Webhook', description: 'Envía datos a un sistema externo al marcar un trato como "Ganado".', active: false, icon: Webhook }
];

export default function Settings() {
    const [rules, setRules] = useState<AutomationRule[]>(initialRules);
    const [activeTab, setActiveTab] = useState('automatizaciones');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleRule = (id: string) => {
        setRules(rules.map(rule => rule.id === id ? { ...rule, active: !rule.active } : rule));
    };

    const handleAddRule = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        setRules([...rules, {
            id: Date.now().toString(),
            name: formData.get('name') as string,
            description: formData.get('description') as string,
            active: true,
            icon: Zap
        }]);

        setIsModalOpen(false);
    };

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Configuración y Automatización</h1>
                    <p className="text-muted-foreground mt-1">
                        Gestiona los ajustes generales del CRM y flujos de trabajo automáticos.
                    </p>
                </div>
                <button
                    onClick={() => alert("Configuración guardada correctamente.")}
                    className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Save size={18} />
                    Guardar Cambios
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Settings Navigation */}
                <div className="md:col-span-1 space-y-1">
                    <button
                        onClick={() => setActiveTab('automatizaciones')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${activeTab === 'automatizaciones' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    >
                        <Zap size={18} />
                        Automatizaciones
                    </button>
                    <button
                        onClick={() => setActiveTab('perfil')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${activeTab === 'perfil' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    >
                        <User size={18} />
                        Perfil y Cuenta
                    </button>
                    <button
                        onClick={() => setActiveTab('notificaciones')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${activeTab === 'notificaciones' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    >
                        <Bell size={18} />
                        Notificaciones
                    </button>
                    <button
                        onClick={() => setActiveTab('seguridad')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-colors ${activeTab === 'seguridad' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    >
                        <Shield size={18} />
                        Seguridad
                    </button>
                </div>

                {/* Settings Content */}
                <div className="md:col-span-3 space-y-6">
                    {activeTab === 'automatizaciones' && (
                        <div className="bg-card border border-border rounded-xl shadow-sm p-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-xl font-semibold">Flujos de Trabajo Activos</h2>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        Activa o desactiva las reglas de automatización para tu equipo.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="flex items-center gap-2 text-sm font-medium text-primary hover:bg-primary/10 px-3 py-1.5 rounded-md transition-colors"
                                >
                                    <Plus size={16} />
                                    Crear Regla
                                </button>
                            </div>

                            <div className="space-y-4">
                                {rules.map(rule => (
                                    <div key={rule.id} className="flex items-start sm:items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors bg-background">
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-1 sm:mt-0">
                                                <rule.icon size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-foreground">{rule.name}</h3>
                                                <p className="text-sm text-muted-foreground mt-0.5">{rule.description}</p>
                                            </div>
                                        </div>

                                        {/* Toggle Switch */}
                                        <button
                                            onClick={() => toggleRule(rule.id)}
                                            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ml-4 ${rule.active ? 'bg-primary' : 'bg-muted'}`}
                                            role="switch"
                                            aria-checked={rule.active}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition duration-200 ease-in-out ${rule.active ? 'translate-x-5' : 'translate-x-0'}`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'perfil' && (
                        <div className="bg-card border border-border rounded-xl shadow-sm p-6 py-16 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                                <User size={32} />
                            </div>
                            <h2 className="text-xl font-semibold mb-2">Perfil y Cuenta</h2>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Esta sección está actualmente en desarrollo. Próximamente podrás gestionar tus datos personales, contraseña y avatar desde aquí.
                            </p>
                        </div>
                    )}

                    {activeTab === 'notificaciones' && (
                        <div className="bg-card border border-border rounded-xl shadow-sm p-6 py-16 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4">
                                <Bell size={32} />
                            </div>
                            <h2 className="text-xl font-semibold mb-2">Centro de Notificaciones</h2>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Configura cómo y cuándo deseas ser notificado sobre las actividades de tu equipo y clientes. Estará disponible muy pronto.
                            </p>
                        </div>
                    )}

                    {activeTab === 'seguridad' && (
                        <div className="bg-card border border-border rounded-xl shadow-sm p-6 py-16 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                                <Shield size={32} />
                            </div>
                            <h2 className="text-xl font-semibold mb-2">Privacidad y Seguridad</h2>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Podrás descargar tus datos, activar la autenticación de dos factores y revisar las conexiones activas en versiones futuras.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Crear Flujo Automático">
                <form onSubmit={handleAddRule} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Nombre de la Regla</label>
                        <input name="name" required placeholder="Ej. Notificar a fin de mes" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Descripción</label>
                        <textarea name="description" required rows={3} placeholder="Describe qué hace esta regla o en qué condiciones se activa..." className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                            Guardar Regla
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
