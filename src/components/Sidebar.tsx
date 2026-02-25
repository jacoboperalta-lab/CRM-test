import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    Target,
    CheckSquare,
    Settings,
    Flame
} from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: Users, label: "Clientes", path: "/clientes" },
    { icon: Target, label: "Pipeline", path: "/pipeline" },
    { icon: CheckSquare, label: "Actividades", path: "/actividades" },
];

export function Sidebar() {
    return (
        <aside className="w-64 border-r border-border bg-card p-4 hidden md:flex flex-col h-full">
            <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                    <Flame size={20} />
                </div>
                <h2 className="text-xl font-bold tracking-tight">Antigravity</h2>
            </div>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )
                        }
                    >
                        <item.icon size={18} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-border">
                <NavLink
                    to="/configuracion"
                    className={({ isActive }) =>
                        cn(
                            "flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium transition-colors duration-200",
                            isActive
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )
                    }
                >
                    <Settings size={18} />
                    Configuración
                </NavLink>
            </div>
        </aside>
    );
}
