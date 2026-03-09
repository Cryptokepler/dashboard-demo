"use client";
import { useState } from "react";
import { Search, X, Mail, Phone, MapPin, DollarSign, Calendar, StickyNote, Plus, Download } from "lucide-react";
import { clientes, Cliente } from "@/lib/mock-data";

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Cliente | null>(null);

  const filtered = clientes.filter(
    (c) => c.nombre.toLowerCase().includes(search.toLowerCase()) || c.empresa.toLowerCase().includes(search.toLowerCase())
  );
  const totalRevenue = clientes.reduce((s, c) => s + c.totalCompras, 0);

  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-white">Clientes</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">{clientes.length} clientes activos · <span className="text-emerald-400 font-semibold">${(totalRevenue / 1000000).toFixed(1)}M</span> facturado</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3.5 py-2 rounded-xl text-[12px] font-medium bg-[#141821] border border-[#1e2433] text-[#8892a8] hover:text-white transition-all flex items-center gap-1.5">
            <Download size={14} /> Exportar
          </button>
          <button className="px-3.5 py-2 rounded-xl text-[12px] font-medium bg-gradient-to-r from-[#635bff] to-[#7c3aed] text-white flex items-center gap-1.5 shadow-lg shadow-[#635bff]/15">
            <Plus size={14} /> Nuevo Cliente
          </button>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b6478]" />
        <input
          type="text"
          placeholder="Buscar por nombre o empresa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#141821] border border-[#1e2433] rounded-xl pl-10 pr-4 py-2.5 text-white text-[13px] placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 transition-all"
        />
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[#1e2433]">
                {["Cliente", "Empresa", "Email", "Total Compras", "Última Compra"].map((h) => (
                  <th key={h} className={`text-left px-5 py-3.5 text-[11px] text-[#5b6478] font-semibold uppercase tracking-wider ${h === "Total Compras" ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="border-b border-[#1e2433]/50 hover:bg-[#141821]/80 transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#635bff]/20 to-[#7c3aed]/20 flex items-center justify-center text-[10px] font-bold text-[#635bff]">
                        {c.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-white">{c.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[#8892a8]">{c.empresa}</td>
                  <td className="px-5 py-3.5 text-[#5b6478]">{c.email}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-emerald-400">${c.totalCompras.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-[#5b6478]">{c.ultimaCompra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-[#0f1219] rounded-2xl border border-[#1e2433] max-w-lg w-full p-6 space-y-5 shadow-2xl animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#635bff] to-[#7c3aed] flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-[#635bff]/20">
                  {selected.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-white">{selected.nombre}</h3>
                  <p className="text-[13px] text-[#5b6478]">{selected.empresa}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-[#5b6478] hover:text-white p-1 rounded-lg hover:bg-[#1e2433] transition-all">
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Mail, label: "Email", value: selected.email, color: "text-[#635bff]" },
                { icon: Phone, label: "Teléfono", value: selected.telefono, color: "text-[#635bff]" },
                { icon: MapPin, label: "Dirección", value: selected.direccion, color: "text-[#635bff]" },
                { icon: DollarSign, label: "Total Compras", value: `$${selected.totalCompras.toLocaleString()}`, color: "text-emerald-400" },
              ].map((item, i) => (
                <div key={i} className="bg-[#141821] rounded-xl p-3.5 flex items-start gap-3">
                  <item.icon size={15} className={`${item.color} mt-0.5 shrink-0`} />
                  <div className="min-w-0">
                    <p className="text-[10px] text-[#5b6478] uppercase tracking-wider font-semibold">{item.label}</p>
                    <p className="text-[12px] text-white mt-0.5 break-words">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#141821] rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 mb-1.5">
                <StickyNote size={13} className="text-[#5b6478]" />
                <p className="text-[10px] text-[#5b6478] uppercase tracking-wider font-semibold">Notas</p>
              </div>
              <p className="text-[12px] text-[#8892a8]">{selected.notas}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
