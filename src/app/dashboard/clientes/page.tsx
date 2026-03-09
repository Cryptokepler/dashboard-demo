"use client";
import { useState } from "react";
import { Search, X, Mail, Phone, MapPin, DollarSign } from "lucide-react";
import { clientes, Cliente } from "@/lib/mock-data";

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Cliente | null>(null);

  const filtered = clientes.filter(
    (c) => c.nombre.toLowerCase().includes(search.toLowerCase()) || c.empresa.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Clientes</h2>
        <p className="text-slate-400 mt-1">Directorio de clientes activos</p>
      </div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Buscar cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1e2235] border border-[#2a2f45] rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-sm"
        />
      </div>

      <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#2a2f45]">
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Cliente</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Empresa</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Email</th>
                <th className="text-right px-5 py-3.5 text-slate-400 font-medium">Total Compras</th>
                <th className="text-left px-5 py-3.5 text-slate-400 font-medium">Última Compra</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="border-b border-[#2a2f45]/50 hover:bg-[#252a3f] transition-colors cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                        {c.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="text-white font-medium">{c.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-300">{c.empresa}</td>
                  <td className="px-5 py-3.5 text-slate-400">{c.email}</td>
                  <td className="px-5 py-3.5 text-right text-emerald-400 font-medium">${c.totalCompras.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-slate-400">{c.ultimaCompra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-[#1a1d2e] rounded-2xl border border-[#2a2f45] max-w-lg w-full p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold">
                  {selected.nombre.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{selected.nombre}</h3>
                  <p className="text-slate-400">{selected.empresa}</p>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#252a3f] rounded-lg p-3 flex items-center gap-3">
                <Mail size={16} className="text-indigo-400" />
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="text-sm text-white">{selected.email}</p>
                </div>
              </div>
              <div className="bg-[#252a3f] rounded-lg p-3 flex items-center gap-3">
                <Phone size={16} className="text-indigo-400" />
                <div>
                  <p className="text-xs text-slate-400">Teléfono</p>
                  <p className="text-sm text-white">{selected.telefono}</p>
                </div>
              </div>
              <div className="bg-[#252a3f] rounded-lg p-3 flex items-center gap-3">
                <MapPin size={16} className="text-indigo-400" />
                <div>
                  <p className="text-xs text-slate-400">Dirección</p>
                  <p className="text-sm text-white">{selected.direccion}</p>
                </div>
              </div>
              <div className="bg-[#252a3f] rounded-lg p-3 flex items-center gap-3">
                <DollarSign size={16} className="text-emerald-400" />
                <div>
                  <p className="text-xs text-slate-400">Total Compras</p>
                  <p className="text-sm text-emerald-400 font-bold">${selected.totalCompras.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#252a3f] rounded-lg p-3">
              <p className="text-xs text-slate-400 mb-1">Notas</p>
              <p className="text-sm text-slate-300">{selected.notas}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
