"use client";
import { ConversionFunnelChart, PipelineLineChart, LeadsBySourceChart } from "@/components/Charts";
import { conversionFunnel, pipelineOverTime, leadsPorFuente } from "@/lib/mock-data";

export default function ReportesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Reportes</h2>
        <p className="text-slate-400 mt-1">Análisis y métricas de rendimiento</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ConversionFunnelChart data={conversionFunnel} />
        <LeadsBySourceChart data={leadsPorFuente} />
      </div>

      <PipelineLineChart data={pipelineOverTime} />
    </div>
  );
}
