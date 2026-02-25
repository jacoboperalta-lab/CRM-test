import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";

export function Layout() {
    return (
        <div className="flex h-screen bg-background text-foreground">
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
                <Header />

                {/* Page Content */}
                <main className="flex-1 overflow-auto bg-muted/20">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
