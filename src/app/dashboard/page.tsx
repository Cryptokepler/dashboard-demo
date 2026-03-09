"use client";
import { Users, UserPlus, Target, DollarSign, CheckSquare, Calendar, TrendingUp, Briefcase, ArrowUpRight, Clock, Circle } from "lucide-react";
import KPICard from "@/components/KPICard";
import { LeadsLineChart, SalesBarChart } from "@/components/Charts";
import { leadsPerMonth, ventasPorEtapa, leads, tareas, citas } from "@/lib/mock-data";

const kpis = [
  { title: "Total Leads", value: "32", change: "12%", changeType: "up" as const, icon: Users, iconBg: "bg-[#635bff]/10", iconColor: "text-[#635bff]" },
  { title: "Leads Nuevos (Mar)", value: "11", change: "3 esta semana", changeType: "up" as const, icon: UserPlus, iconBg: "bg-blue-500/10", iconColor: "text-blue-400" },
  { title: "Oportunidades Activas", value: "12", change: "4 en cierre", changeType: "neutral" as const, icon: Target, iconBg: "bg-violet-500/10", iconColor: "text-violet-400" },
  { title: "Ventas Cerradas", value: "$915K", change: "18%", changeType: "up" as const, icon: DollarSign, iconBg: "bg-emerald-500/10", iconColor: "text-emerald-400" },
  { title: "Tareas Pendientes", value: "15", change: "5 urgentes", changeType: "down" as const, icon: CheckSquare, iconBg: "bg-amber-500/10", iconColor: "text-amber-400" },
  { title: "Citas esta Semana", value: "12", change: "3 hoy", changeType: "neutral" as const, icon: Calendar, iconBg: "bg-cyan-500/10", iconColor: "text-cyan-400" },
  { title: "Tasa de Conversión", value: "24.3%", change: "2.1%", changeType: "up" as const, icon: TrendingUp, iconBg: "bg-rose-500/10", iconColor: "text-rose-400" },
  { title: "Valor del Pipeline", value: "$5.2M", change: "$400K", changeType: "up" as const, icon: Briefcase, iconBg: "bg-purple-500/10", iconColor: "text-purple-400" },
];

const statusDot: Record<string, string> = {
  Nuevo: "bg-blue-400",
  Contactado: "bg-amber-400",
  Calificado: "bg-emerald-400",
  Perdido: "bg-red-400",
};

const priorityBadge: Record<string, string> = {
  Alta: "bg-red-500/10 text-red-400",
  Media: "bg-amber-500/10 text-amber-400",
  Baja: "bg-blue-500/10 text-blue-400",
};

const tipoCita: Record<string, string> = {
  Virtual: "text-[#635bff]",
  Presencial: "text-emerald-400",
  Llamada: "text-amber-400",
};

export default function DashboardPage() {
  const recentLeads = [...leads].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 8);
  const pendingTasks = tareas.filter((t) => !t.completada).sort((a, b) => {
    const p = { Alta: 0, Media: 1, Baja: 2 };
    return p[a.prioridad] - p[b.prioridad];
  }).slice(0, 5);
  const upcomingCitas = citas.slice(0, 5);

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="text-[13px] text-[#5b6478] font-medium">Lunes, 9 de Marzo 2026</p>
          <h2 className="text-[22px] font-bold text-white mt-0.5">Buenos días, Juan 👋</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[12px] text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Sistema operativo
          </span>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((kpi, i) => (
          <KPICard key={kpi.title} {...kpi} index={i} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LeadsLineChart data={leadsPerMonth} />
        <SalesBarChart data={ventasPorEtapa} />
      </div>

      {/* Bottom 3-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Leads */}
        <div className="lg:col-span-1 glass-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <h3 className="text-[14px] font-semibold text-white">Leads Recientes</h3>
            <a href="/dashboard/leads" className="text-[12px] text-[#635bff] hover:text-[#7c6fff] font-medium flex items-center gap-0.5 transition-colors">
              Ver todos <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="divide-y divide-[#1e2433]">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-3 px-5 py-3 hover:bg-[#1a1f2e]/50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#635bff]/20 to-[#7c3aed]/20 flex items-center justify-center text-[11px] font-bold text-[#635bff] shrink-0">
                  {lead.nombre.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-white truncate">{lead.nombre}</p>
                  <p className="text-[11px] text-[#5b6478] truncate">{lead.empresa}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[12px] font-semibold text-white">${lead.valor.toLocaleString()}</p>
                  <div className="flex items-center gap-1 justify-end">
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDot[lead.status]}`} />
                    <span className="text-[10px] text-[#5b6478]">{lead.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <h3 className="text-[14px] font-semibold text-white">Tareas Prioritarias</h3>
            <a href="/dashboard/tareas" className="text-[12px] text-[#635bff] hover:text-[#7c6fff] font-medium flex items-center gap-0.5 transition-colors">
              Ver todas <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="divide-y divide-[#1e2433]">
            {pendingTasks.map((t) => (
              <div key={t.id} className="px-5 py-3 hover:bg-[#1a1f2e]/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">
                    <Circle size={16} className="text-[#2a3144]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-[13px] font-medium text-white">{t.titulo}</p>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${priorityBadge[t.prioridad]}`}>
                        {t.prioridad}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[11px] text-[#5b6478] flex items-center gap-1">
                        <Clock size={10} /> {t.fechaLimite}
                      </span>
                      <span className="text-[11px] text-[#5b6478]">{t.asignado}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <h3 className="text-[14px] font-semibold text-white">Próximas Citas</h3>
            <a href="/dashboard/citas" className="text-[12px] text-[#635bff] hover:text-[#7c6fff] font-medium flex items-center gap-0.5 transition-colors">
              Ver agenda <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="divide-y divide-[#1e2433]">
            {upcomingCitas.map((c) => (
              <div key={c.id} className="px-5 py-3 hover:bg-[#1a1f2e]/50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[13px] font-medium text-white">{c.titulo}</p>
                  <span className={`text-[10px] font-semibold ${tipoCita[c.tipo] || "text-[#5b6478]"}`}>{c.tipo}</span>
                </div>
                <p className="text-[11px] text-[#5b6478]">{c.cliente}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[11px] text-[#8892a8] bg-[#1e2433] px-2 py-0.5 rounded font-medium">
                    {c.fecha}
                  </span>
                  <span className="text-[11px] text-[#8892a8] font-medium">
                    {c.horaInicio} – {c.horaFin}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
