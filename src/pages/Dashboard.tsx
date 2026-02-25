import {
    Users,
    Target,
    Briefcase,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
} from 'recharts';

const metrics = [
    {
        title: "Total Clientes",
        value: "2,543",
        change: "+12.5%",
        trend: "up",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        title: "Leads Activos",
        value: "842",
        change: "+5.2%",
        trend: "up",
        icon: Target,
        color: "text-amber-500",
        bg: "bg-amber-500/10"
    },
    {
        title: "Nuevas Oportunidades",
        value: "145",
        change: "-2.4%",
        trend: "down",
        icon: Briefcase,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10"
    },
    {
        title: "Tasa de Conversión",
        value: "24.8%",
        change: "+4.1%",
        trend: "up",
        icon: TrendingUp,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    }
];

const revenueData = [
    { name: 'Ene', previstos: 4000, reales: 2400 },
    { name: 'Feb', previstos: 3000, reales: 1398 },
    { name: 'Mar', previstos: 2000, reales: 9800 },
    { name: 'Abr', previstos: 2780, reales: 3908 },
    { name: 'May', previstos: 1890, reales: 4800 },
    { name: 'Jun', previstos: 2390, reales: 3800 },
    { name: 'Jul', previstos: 3490, reales: 4300 },
];

const leadsData = [
    { name: 'Orgánico', value: 400 },
    { name: 'Referidos', value: 300 },
    { name: 'Social', value: 300 },
    { name: 'Ads', value: 200 },
];

export default function Dashboard() {
    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground">
                    Resumen general de la actividad comercial y rendimiento de ventas.
                </p>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, i) => (
                    <div
                        key={i}
                        className="p-6 bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start">
                            <div className="flex flex-col gap-1">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {metric.title}
                                </p>
                                <h3 className="text-2xl font-bold">{metric.value}</h3>
                            </div>
                            <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center ${metric.bg} ${metric.color}`}>
                                <metric.icon size={20} />
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-1.5 text-sm">
                            <span className={`flex items-center font-medium ${metric.trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
                                {metric.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {metric.change}
                            </span>
                            <span className="text-muted-foreground">vs mes anterior</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 bg-card border border-border rounded-xl shadow-sm min-h-[400px] flex flex-col">
                    <h3 className="text-lg font-semibold mb-6">Ingresos Previstos vs Reales</h3>
                    <div className="flex-1 w-full h-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={revenueData}
                                margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                                    dx={-10}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--color-background)',
                                        borderColor: 'var(--color-border)',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                        color: 'var(--color-foreground)'
                                    }}
                                    itemStyle={{ color: 'var(--color-foreground)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="reales"
                                    stroke="var(--color-primary)"
                                    strokeWidth={3}
                                    dot={{ r: 4, strokeWidth: 2, fill: 'var(--color-background)', stroke: 'var(--color-primary)' }}
                                    activeDot={{ r: 6, strokeWidth: 0, fill: 'var(--color-primary)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="previstos"
                                    stroke="var(--color-muted-foreground)"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="p-6 bg-card border border-border rounded-xl shadow-sm min-h-[400px] flex flex-col">
                    <h3 className="text-lg font-semibold mb-6">Leads por Origen</h3>
                    <div className="flex-1 w-full h-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={leadsData}
                                layout="vertical"
                                margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" />
                                <XAxis
                                    type="number"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-foreground)', fontSize: 12, opacity: 0.7 }}
                                />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--color-foreground)', fontSize: 13, fontWeight: 500 }}
                                    width={80}
                                />
                                <Tooltip
                                    cursor={{ fill: 'var(--color-muted)', opacity: 0.4 }}
                                    contentStyle={{
                                        backgroundColor: 'var(--color-background)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '8px',
                                        color: 'var(--color-foreground)'
                                    }}
                                    itemStyle={{ color: 'var(--color-foreground)' }}
                                />
                                <Bar
                                    dataKey="value"
                                    fill="var(--color-primary)"
                                    radius={[0, 4, 4, 0]}
                                    barSize={24}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
