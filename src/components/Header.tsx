import { Bell, Search } from "lucide-react";

export function Header() {
    return (
        <header className="h-16 border-b border-border bg-card flex items-center px-6 sticky top-0 z-10">

            {/* Search Input */}
            <div className="flex-1 max-w-md hidden md:flex items-center relative">
                <Search className="absolute left-3 text-muted-foreground" size={18} />
                <input
                    type="text"
                    placeholder="Buscar clientes, leads o tareas..."
                    className="w-full bg-muted/50 border border-transparent rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50 focus:bg-background transition-colors"
                />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 ml-auto">
                <button
                    onClick={() => alert("No tienes nuevas notificaciones.")}
                    className="relative p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors"
                >
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
                </button>

                <div className="h-8 w-px bg-border mx-1"></div>

                <button className="flex items-center gap-2 hover:bg-muted py-1 px-2 rounded-lg transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        DA
                    </div>
                    <div className="hidden md:flex flex-col items-start">
                        <span className="text-sm font-medium leading-none">Diego A.</span>
                        <span className="text-xs text-muted-foreground mt-1">Admin</span>
                    </div>
                </button>
            </div>
        </header>
    );
}
