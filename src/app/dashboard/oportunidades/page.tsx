"use client";
import { oportunidades, OportunidadStage } from "@/lib/mock-data";
import { DollarSign, User, CalendarDays } from "lucide-react";

const columns: { stage: OportunidadStage; accent: string; dot: string }[] = [
  { stage: "Prospecto", accent: "border-l-blue-500", dot: "bg-blue-500" },
  { stage: "Propuesta", accent: "border-l-amber-500", dot: "bg-amber-500" },
  { stage: "Negociación", accent: "border-l-[#635bff]", dot: "bg-[#635bff]" },
  { stage: "Cerrado", accent: "border-l-emerald-500", dot: "bg-emerald-500" },
];

export default function OportunidadesPage() {
  const totalPipeline = oportunidades.reduce((s, o) => s + o.valor, 0);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-white">Oportunidades</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">Pipeline total: <span className="text-emerald-400 font-semibold">${(totalPipeline / 1000000).toFixed(1)}M</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map(({ stage, accent, dot }) => {
          const items = oportunidades.filter((o) => o.etapa === stage);
          const total = items.reduce((s, o) => s + o.valor, 0);
          return (
            <div key={stage} className="space-y-3">
              <div className={`flex items-center justify-between px-4 py-3 rounded-xl glass-card border-l-[3px] ${accent}`}>
                <div className="flex items-center gap-2.5">
                  <span className={`w-2 h-2 rounded-full ${dot}`} />
                  <h3 className="text-[13px] font-semibold text-white">{stage}</h3>
                  <span className="text-[11px] bg-[#0f1219] text-[#5b6478] px-2 py-0.5 rounded-md font-medium">{items.length}</span>
                </div>
                <span className="text-[11px] text-[#5b6478] font-medium">${(total / 1000).toFixed(0)}K</span>
              </div>

              <div className="space-y-2.5">
                {items.map((op) => (
                  <div key={op.id} className="glass-card rounded-xl p-4 cursor-pointer group transition-all duration-200">
                    <h4 className="text-[13px] font-semibold text-white group-hover:text-[#635bff] transition-colors leading-snug">{op.nombre}</h4>
                    <p className="text-[11px] text-[#5b6478] mt-1">{op.empresa}</p>

                    <div className="flex items-center gap-1.5 mt-3">
                      <DollarSign size={13} className="text-emerald-400" />
                      <span className="text-[14px] font-bold text-emerald-400">{(op.valor / 1000).toFixed(0)}K</span>
                      <span className="text-[11px] text-[#5b6478] ml-auto">{op.probabilidad}% prob.</span>
                    </div>

                    <div className="mt-2.5 w-full bg-[#0f1219] rounded-full h-1">
                      <div className={`h-1 rounded-full ${dot} transition-all duration-500`} style={{ width: `${op.probabilidad}%` }} />
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#1e2433]">
                      <span className="text-[10px] text-[#5b6478] flex items-center gap-1"><User size={10} />{op.contacto}</span>
                      <span className="text-[10px] text-[#5b6478] flex items-center gap-1"><CalendarDays size={10} />{op.fechaCierre}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
