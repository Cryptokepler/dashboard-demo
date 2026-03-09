"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";

const tooltipStyle = {
  backgroundColor: "#141821",
  border: "1px solid #1e2433",
  borderRadius: "12px",
  color: "#f0f2f5",
  fontSize: "12px",
  padding: "10px 14px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
};

export function LeadsLineChart({ data }: { data: { mes: string; leads: number; conversiones: number }[] }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[14px] font-semibold text-white">Tendencia de Leads</h3>
          <p className="text-[11px] text-[#5b6478] mt-0.5">Últimos 6 meses</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[11px] text-[#8892a8]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#635bff]" /> Leads
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-[#8892a8]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Conversiones
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#635bff" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#635bff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2433" vertical={false} />
          <XAxis dataKey="mes" stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} width={30} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: "#635bff", strokeWidth: 1, strokeDasharray: "4 4" }} />
          <Area type="monotone" dataKey="leads" stroke="#635bff" fill="url(#leadGrad)" strokeWidth={2.5} dot={{ r: 3, fill: "#635bff", stroke: "#141821", strokeWidth: 2 }} activeDot={{ r: 5, fill: "#635bff", stroke: "#fff", strokeWidth: 2 }} name="Leads" />
          <Area type="monotone" dataKey="conversiones" stroke="#10b981" fill="url(#convGrad)" strokeWidth={2} dot={{ r: 3, fill: "#10b981", stroke: "#141821", strokeWidth: 2 }} name="Conversiones" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SalesBarChart({ data }: { data: { etapa: string; valor: number; count: number }[] }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[14px] font-semibold text-white">Ventas por Etapa</h3>
          <p className="text-[11px] text-[#5b6478] mt-0.5">Distribución del pipeline</p>
        </div>
        <span className="text-[12px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg font-semibold">$6.72M total</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} barSize={40}>
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#635bff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2433" vertical={false} />
          <XAxis dataKey="etapa" stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} width={45} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, "Valor"]} cursor={{ fill: "rgba(99, 91, 255, 0.05)" }} />
          <Bar dataKey="valor" fill="url(#barGrad)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PipelineLineChart({ data }: { data: { mes: string; valor: number }[] }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[14px] font-semibold text-white">Valor del Pipeline</h3>
          <p className="text-[11px] text-[#5b6478] mt-0.5">Evolución últimos 6 meses</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2433" vertical={false} />
          <XAxis dataKey="mes" stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#5b6478" fontSize={11} tickLine={false} axisLine={false} width={50} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${Number(v).toLocaleString()}`, "Pipeline"]} />
          <Area type="monotone" dataKey="valor" stroke="#a78bfa" fill="url(#pipeGrad)" strokeWidth={2.5} dot={{ r: 3, fill: "#a78bfa", stroke: "#141821", strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const COLORS = ["#635bff", "#7c3aed", "#a78bfa", "#3b82f6", "#10b981", "#f59e0b"];

export function LeadsBySourceChart({ data }: { data: { fuente: string; cantidad: number }[] }) {
  const total = data.reduce((s, d) => s + d.cantidad, 0);
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-5">
        <h3 className="text-[14px] font-semibold text-white">Leads por Fuente</h3>
        <p className="text-[11px] text-[#5b6478] mt-0.5">{total} leads totales</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="w-48 h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="cantidad" nameKey="fuente" cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} strokeWidth={0}>
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2.5 w-full">
          {data.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <span className="text-[12px] text-[#8892a8] flex-1">{item.fuente}</span>
              <span className="text-[12px] font-semibold text-white">{item.cantidad}</span>
              <span className="text-[11px] text-[#5b6478] w-10 text-right">{((item.cantidad / total) * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ConversionFunnelChart({ data }: { data: { etapa: string; valor: number }[] }) {
  const maxVal = data[0].valor;
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-5">
        <h3 className="text-[14px] font-semibold text-white">Embudo de Conversión</h3>
        <p className="text-[11px] text-[#5b6478] mt-0.5">De lead a cierre</p>
      </div>
      <div className="space-y-3">
        {data.map((item, i) => {
          const width = Math.max((item.valor / maxVal) * 100, 12);
          const rate = i > 0 ? ((item.valor / data[i - 1].valor) * 100).toFixed(0) : "100";
          return (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] text-[#8892a8] font-medium">{item.etapa}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-bold text-white">{item.valor}</span>
                  {i > 0 && <span className="text-[10px] text-[#5b6478]">({rate}%)</span>}
                </div>
              </div>
              <div className="w-full h-8 bg-[#0f1219] rounded-lg overflow-hidden">
                <div
                  className="h-full rounded-lg transition-all duration-700 flex items-center justify-center"
                  style={{
                    width: `${width}%`,
                    background: `linear-gradient(90deg, ${COLORS[i]}, ${COLORS[i]}99)`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
