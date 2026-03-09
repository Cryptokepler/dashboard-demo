"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";

const tooltipStyle = { backgroundColor: "#1e2235", border: "1px solid #2a2f45", borderRadius: "8px", color: "#f1f5f9", fontSize: "13px" };

export function LeadsLineChart({ data }: { data: { mes: string; leads: number; conversiones: number }[] }) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5">
      <h3 className="text-white font-semibold mb-4">Leads por Mes</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2f45" />
          <XAxis dataKey="mes" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="leads" stroke="#6366f1" fill="url(#leadGrad)" strokeWidth={2} name="Leads" />
          <Area type="monotone" dataKey="conversiones" stroke="#22c55e" fill="url(#convGrad)" strokeWidth={2} name="Conversiones" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SalesBarChart({ data }: { data: { etapa: string; valor: number; count: number }[] }) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5">
      <h3 className="text-white font-semibold mb-4">Ventas por Etapa</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2f45" />
          <XAxis dataKey="etapa" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, "Valor"]} />
          <Bar dataKey="valor" fill="#818cf8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PipelineLineChart({ data }: { data: { mes: string; valor: number }[] }) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5">
      <h3 className="text-white font-semibold mb-4">Valor Pipeline en el Tiempo</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2f45" />
          <XAxis dataKey="mes" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, "Pipeline"]} />
          <Area type="monotone" dataKey="valor" stroke="#a78bfa" fill="url(#pipeGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const COLORS = ["#6366f1", "#818cf8", "#a78bfa", "#c4b5fd", "#22c55e", "#f59e0b"];

export function LeadsBySourceChart({ data }: { data: { fuente: string; cantidad: number }[] }) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5">
      <h3 className="text-white font-semibold mb-4">Leads por Fuente</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} dataKey="cantidad" nameKey="fuente" cx="50%" cy="50%" outerRadius={100} label={({ name, percent }) => `${name} ${((percent as number) * 100).toFixed(0)}%`} labelLine={false}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ConversionFunnelChart({ data }: { data: { etapa: string; valor: number }[] }) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5">
      <h3 className="text-white font-semibold mb-4">Embudo de Conversión</h3>
      <div className="space-y-3 mt-6">
        {data.map((item, i) => {
          const maxVal = data[0].valor;
          const width = (item.valor / maxVal) * 100;
          return (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm text-slate-400 w-28 text-right shrink-0">{item.etapa}</span>
              <div className="flex-1 h-9 bg-[#252a3f] rounded-lg overflow-hidden relative">
                <div
                  className="h-full rounded-lg flex items-center justify-end pr-3 transition-all"
                  style={{ width: `${width}%`, background: `linear-gradient(90deg, ${COLORS[i]}, ${COLORS[i]}dd)` }}
                >
                  <span className="text-xs font-bold text-white">{item.valor}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
