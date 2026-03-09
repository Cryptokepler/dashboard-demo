"use client";
import { useState } from "react";
import { Search, Download, Plus } from "lucide-react";
import { leads, LeadStatus } from "@/lib/mock-data";

const statusColors: Record<LeadStatus, string> = {
  Nuevo: "bg-blue-500/10 text-blue-400",
  Contactado: "bg-amber-500/10 text-amber-400",
  Calificado: "bg-emerald-500/10 text-emerald-400",
  Perdido: "bg-red-500/10 text-red-400",
};
const statuses: ("Todos" | LeadStatus)[] = ["Todos", "Nuevo", "Contactado", "Calificado", "Perdido"];

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"Todos" | LeadStatus>("Todos");

  const filtered = leads.filter((l) => {
    const matchSearch = l.nombre.toLowerCase().includes(search.toLowerCase()) || l.empresa.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "Todos" || l.status === filter;
    return matchSearch && matchFilter;
  });

  const counts: Record<string, number> = { Todos: leads.length };
  leads.forEach((l) => { counts[l.status] = (counts[l.status] || 0) + 1; });

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-white">Leads</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">{leads.length} prospectos registrados</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3.5 py-2 rounded-xl text-[12px] font-medium bg-[#141821] border border-[#1e2433] text-[#8892a8] hover:text-white transition-all flex items-center gap-1.5">
            <Download size={14} /> Exportar
          </button>
          <button className="px-3.5 py-2 rounded-xl text-[12px] font-medium bg-gradient-to-r from-[#635bff] to-[#7c3aed] text-white flex items-center gap-1.5 shadow-lg shadow-[#635bff]/15">
            <Plus size={14} /> Nuevo Lead
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b6478]" />
          <input
            type="text"
            placeholder="Buscar por nombre o empresa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#141821] border border-[#1e2433] rounded-xl pl-10 pr-4 py-2.5 text-white text-[13px] placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 transition-all"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3.5 py-2.5 rounded-xl text-[12px] font-medium whitespace-nowrap transition-all ${
                filter === s
                  ? "bg-[#635bff]/10 text-[#635bff] ring-1 ring-[#635bff]/20"
                  : "bg-[#141821] text-[#5b6478] border border-[#1e2433] hover:text-[#8892a8]"
              }`}
            >
              {s} <span className="ml-1 opacity-60">{counts[s] || 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[#1e2433]">
                {["Nombre", "Empresa", "Email", "Status", "Valor", "Fuente", "Fecha"].map((h) => (
                  <th key={h} className={`text-left px-5 py-3.5 text-[11px] text-[#5b6478] font-semibold uppercase tracking-wider ${h === "Valor" ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} className="border-b border-[#1e2433]/50 hover:bg-[#141821]/80 transition-colors cursor-pointer">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#635bff]/20 to-[#7c3aed]/20 flex items-center justify-center text-[10px] font-bold text-[#635bff]">
                        {lead.nombre.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-white">{lead.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[#8892a8]">{lead.empresa}</td>
                  <td className="px-5 py-3.5 text-[#5b6478]">{lead.email}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2 py-1 rounded-md text-[11px] font-semibold ${statusColors[lead.status]}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-white">${lead.valor.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-[#5b6478]">{lead.fuente}</td>
                  <td className="px-5 py-3.5 text-[#5b6478]">{lead.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#1e2433] text-[12px] text-[#5b6478] flex items-center justify-between">
          <span>Mostrando {filtered.length} de {leads.length} leads</span>
          <span className="text-[#8892a8] font-medium">${filtered.reduce((s, l) => s + l.valor, 0).toLocaleString()} valor total</span>
        </div>
      </div>
    </div>
  );
}
