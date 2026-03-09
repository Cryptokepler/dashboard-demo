"use client";
import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { leads, LeadStatus } from "@/lib/mock-data";

const statusColors: Record<LeadStatus, string> = {
  Nuevo: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Contactado: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Calificado: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  Perdido: "bg-red-500/15 text-red-400 border-red-500/20",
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Leads</h2>
        <p className="text-slate-400 mt-1">Gestión y seguimiento de prospectos</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por nombre o empresa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1e2235] border border-[#2a2f45] rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                filter === s ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20" : "bg-[#1e2235] text-slate-400 border border-[#2a2f45] hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2a2f45]">
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Nombre</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Empresa</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Email</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Status</th>
                <th className="text-right px-5 py-3.5 text-slate-400 font-medium">Valor</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Fuente</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr key={lead.id} className="border-b border-[#2a2f45]/50 hover:bg-[#252a3f] transition-colors">
                  <td className="px-5 py-3.5 text-white font-medium">{lead.nombre}</td>
                  <td className="px-5 py-3.5 text-slate-300">{lead.empresa}</td>
                  <td className="px-5 py-3.5 text-slate-400">{lead.email}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[lead.status]}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-white font-medium">${lead.valor.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-slate-400">{lead.fuente}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#2a2f45] text-sm text-slate-400">
          {filtered.length} de {leads.length} leads
        </div>
      </div>
    </div>
  );
}
