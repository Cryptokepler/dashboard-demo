"use client";
import { ConversionFunnelChart, PipelineLineChart, LeadsBySourceChart } from "@/components/Charts";
import { conversionFunnel, pipelineOverTime, leadsPorFuente } from "@/lib/mock-data";
import { TrendingUp, Target, PieChart } from "lucide-react";

const summaryCards = [
  { label: "Tasa de cierre", value: "9.4%", detail: "3 de 32 leads", icon: Target, color: "text-[#635bff]", bg: "bg-[#635bff]/10" },
  { label: "Crecimiento pipeline", value: "+15%", detail: "vs. mes anterior", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Fuente principal", value: "LinkedIn", detail: "7 leads (22%)", icon: PieChart, color: "text-amber-400", bg: "bg-amber-500/10" },
];

export default function ReportesPage() {
  return (
    <div className="space-y-6 max-w-[1400px]">
      <div>
        <h2 className="text-[22px] font-bold text-white">Reportes</h2>
        <p className="text-[13px] text-[#5b6478] mt-0.5">Análisis de rendimiento y métricas clave</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {summaryCards.map((card, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.bg} shrink-0`}>
              <card.icon size={18} className={card.color} />
            </div>
            <div>
              <p className="text-[20px] font-bold text-white">{card.value}</p>
              <p className="text-[11px] text-[#5b6478]">{card.label} · {card.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ConversionFunnelChart data={conversionFunnel} />
        <LeadsBySourceChart data={leadsPorFuente} />
      </div>

      <PipelineLineChart data={pipelineOverTime} />
    </div>
  );
}
