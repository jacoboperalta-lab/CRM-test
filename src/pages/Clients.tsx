import { useState, type FormEvent } from "react";
import { Plus, Search, MoreHorizontal, FileEdit, Trash2, Phone, Mail } from "lucide-react";
import { useClientStore, type ClientStatus } from "../store/clientStore";
import { useNavigate } from "react-router-dom";
import { Modal } from "../components/Modal";

export default function Clients() {
    const { clients, addClient } = useClientStore();
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddClient = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        addClient({
            id: Date.now().toString(),
            name: formData.get('name') as string,
            company: formData.get('company') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            status: formData.get('status') as ClientStatus,
            lastContact: new Date().toISOString().split('T')[0],
            value: Number(formData.get('value')) || 0,
        });

        setIsModalOpen(false);
    };

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Activo': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'Prospecto': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
            case 'Inactivo': return 'bg-muted text-muted-foreground border-border';
            default: return 'bg-muted text-foreground';
        }
    };

    return (
        <div className="p-8 space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Directorio de Clientes</h1>
                    <p className="text-muted-foreground mt-1">
                        Gestiona tus contactos, empresas y su historial.
                    </p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus size={18} />
                    Nuevo Cliente
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
                {/* Table Toolbar */}
                <div className="p-4 border-b border-border flex justify-between items-center gap-4 bg-muted/30">
                    <div className="relative max-w-sm w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Buscar por nombre, empresa o email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        />
                    </div>
                    <div className="text-sm text-muted-foreground">
                        {filteredClients.length} resultados
                    </div>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-medium">Cliente / Empresa</th>
                                <th className="px-6 py-4 font-medium">Contacto</th>
                                <th className="px-6 py-4 font-medium">Estado</th>
                                <th className="px-6 py-4 font-medium hidden md:table-cell">Último Contacto</th>
                                <th className="px-6 py-4 font-medium text-right">Valor</th>
                                <th className="px-6 py-4 font-medium text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredClients.map((client) => (
                                <tr
                                    key={client.id}
                                    onClick={() => navigate(`/clientes/${client.id}`)}
                                    className="hover:bg-muted/30 transition-colors group cursor-pointer"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                {client.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-foreground group-hover:text-primary transition-colors cursor-pointer">
                                                    {client.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">{client.company}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                                            <div className="flex items-center gap-1.5 hover:text-foreground cursor-pointer transition-colors">
                                                <Mail size={14} /> {client.email}
                                            </div>
                                            <div className="flex items-center gap-1.5 hover:text-foreground cursor-pointer transition-colors">
                                                <Phone size={14} /> {client.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
                                            {client.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">
                                        {client.lastContact}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-right">
                                        ${client.value.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-center text-muted-foreground">
                                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 hover:bg-muted hover:text-primary rounded-md transition-colors" title="Editar">
                                                <FileEdit size={16} />
                                            </button>
                                            <button className="p-1.5 hover:bg-destructive/10 hover:text-destructive rounded-md transition-colors" title="Eliminar">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <button className="p-1 text-muted-foreground hover:text-foreground md:hidden block group-hover:hidden">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredClients.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                                        No se encontraron clientes que coincidan con la búsqueda.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground bg-muted/10">
                    <span>Mostrando 1 a {filteredClients.length} de {clients.length} registros</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-muted disabled:opacity-50" disabled>Anterior</button>
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-muted disabled:opacity-50" disabled>Siguiente</button>
                    </div>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Añadir Nuevo Cliente">
                <form onSubmit={handleAddClient} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Nombre</label>
                            <input name="name" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Empresa</label>
                            <input name="company" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <input name="email" type="email" required className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Teléfono</label>
                            <input name="phone" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Estado</label>
                            <select name="status" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
                                <option value="Prospecto">Prospecto</option>
                                <option value="Activo">Activo</option>
                                <option value="Inactivo">Inactivo</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Valor Estimado ($)</label>
                            <input name="value" type="number" defaultValue="0" className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                            Guardar Cliente
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
