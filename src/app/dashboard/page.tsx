"use client";
import { Users, UserPlus, Target, DollarSign, CheckSquare, Calendar, TrendingUp, Briefcase } from "lucide-react";
import KPICard from "@/components/KPICard";
import { LeadsLineChart, SalesBarChart } from "@/components/Charts";
import { leadsPerMonth, ventasPorEtapa } from "@/lib/mock-data";

const kpis = [
  { title: "Total Leads", value: "32", change: "+12% vs mes anterior", changeType: "up" as const, icon: Users, color: "bg-indigo-500/20" },
  { title: "Leads Nuevos", value: "11", change: "+3 esta semana", changeType: "up" as const, icon: UserPlus, color: "bg-blue-500/20" },
  { title: "Oportunidades Activas", value: "12", change: "4 en negociación", changeType: "neutral" as const, icon: Target, color: "bg-purple-500/20" },
  { title: "Ventas Cerradas", value: "$915K", change: "+18% vs Q anterior", changeType: "up" as const, icon: DollarSign, color: "bg-emerald-500/20" },
  { title: "Tareas Pendientes", value: "15", change: "5 alta prioridad", changeType: "down" as const, icon: CheckSquare, color: "bg-amber-500/20" },
  { title: "Próximas Citas", value: "12", change: "3 hoy", changeType: "neutral" as const, icon: Calendar, color: "bg-cyan-500/20" },
  { title: "Tasa Conversión", value: "24.3%", change: "+2.1% vs mes anterior", changeType: "up" as const, icon: TrendingUp, color: "bg-rose-500/20" },
  { title: "Valor Pipeline", value: "$5.2M", change: "+$400K este mes", changeType: "up" as const, icon: Briefcase, color: "bg-violet-500/20" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Dashboard</h2>
        <p className="text-slate-400 mt-1">Resumen general de ventas y actividad</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LeadsLineChart data={leadsPerMonth} />
        <SalesBarChart data={ventasPorEtapa} />
      </div>
    </div>
  );
}
