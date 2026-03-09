"use client";
import { oportunidades, OportunidadStage } from "@/lib/mock-data";
import { DollarSign } from "lucide-react";

const columns: { stage: OportunidadStage; color: string; bg: string }[] = [
  { stage: "Prospecto", color: "border-blue-500", bg: "bg-blue-500" },
  { stage: "Propuesta", color: "border-amber-500", bg: "bg-amber-500" },
  { stage: "Negociación", color: "border-purple-500", bg: "bg-purple-500" },
  { stage: "Cerrado", color: "border-emerald-500", bg: "bg-emerald-500" },
];

export default function OportunidadesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Oportunidades</h2>
        <p className="text-slate-400 mt-1">Pipeline de ventas por etapa</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map(({ stage, color, bg }) => {
          const items = oportunidades.filter((o) => o.etapa === stage);
          const total = items.reduce((s, o) => s + o.valor, 0);
          return (
            <div key={stage} className="space-y-3">
              <div className={`flex items-center justify-between px-3 py-2 rounded-lg bg-[#1e2235] border-l-4 ${color}`}>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-semibold text-sm">{stage}</h3>
                  <span className="text-xs bg-[#252a3f] text-slate-400 px-2 py-0.5 rounded-full">{items.length}</span>
                </div>
                <span className="text-xs text-slate-400">${(total / 1000000).toFixed(1)}M</span>
              </div>

              <div className="space-y-3">
                {items.map((op) => (
                  <div key={op.id} className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-4 hover:border-[#3a3f55] transition-all cursor-pointer group">
                    <h4 className="text-white font-medium text-sm group-hover:text-indigo-400 transition-colors">{op.nombre}</h4>
                    <p className="text-slate-400 text-xs mt-1">{op.empresa}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                        <DollarSign size={14} />
                        {op.valor.toLocaleString()}
                      </div>
                      <span className="text-xs text-slate-500">{op.probabilidad}%</span>
                    </div>
                    <div className="mt-2 w-full bg-[#252a3f] rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${bg}`} style={{ width: `${op.probabilidad}%` }} />
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-slate-500">{op.contacto}</span>
                      <span className="text-xs text-slate-500">{op.fechaCierre}</span>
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
