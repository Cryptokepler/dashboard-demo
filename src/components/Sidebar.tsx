"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, Target, CheckSquare, Calendar,
  Building2, BarChart3, Settings, Menu, X, LogOut, Zap, ChevronRight
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/leads", label: "Leads", icon: Users },
  { href: "/dashboard/oportunidades", label: "Oportunidades", icon: Target },
  { href: "/dashboard/clientes", label: "Clientes", icon: Building2 },
  { href: "/dashboard/tareas", label: "Tareas", icon: CheckSquare },
  { href: "/dashboard/citas", label: "Citas", icon: Calendar },
  { href: "/dashboard/reportes", label: "Reportes", icon: BarChart3 },
  { href: "/dashboard/configuracion", label: "Configuración", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 md:hidden p-2.5 rounded-xl bg-[#141821] border border-[#1e2433] shadow-lg shadow-black/30"
      >
        {open ? <X size={18} className="text-[#8892a8]" /> : <Menu size={18} className="text-[#8892a8]" />}
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-[260px] bg-[#0a0c12] border-r border-[#1e2433] z-40 transform transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 flex flex-col`}
      >
        {/* Brand */}
        <div className="px-5 py-5 border-b border-[#1e2433]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#635bff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-[#635bff]/20">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-[15px] font-bold text-white tracking-tight">Kepler CRM</h1>
              <p className="text-[11px] text-[#5b6478] font-medium">Plataforma de Ventas</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 pb-2 text-[10px] font-semibold text-[#5b6478] uppercase tracking-wider">Módulos</p>
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 relative ${
                  active
                    ? "bg-[#635bff]/10 text-[#635bff]"
                    : "text-[#8892a8] hover:text-white hover:bg-[#141821]"
                }`}
              >
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#635bff] rounded-r-full" />
                )}
                <item.icon size={17} strokeWidth={active ? 2.2 : 1.8} />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight size={14} className="opacity-50" />}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-[#1e2433]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#141821]/50">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold">JP</div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white truncate">Juan Pérez</p>
              <p className="text-[11px] text-[#5b6478]">Director Comercial</p>
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 mt-1 rounded-xl text-[13px] text-[#5b6478] hover:text-red-400 hover:bg-red-500/5 transition-all"
          >
            <LogOut size={15} />
            Cerrar sesión
          </Link>
        </div>
      </aside>
    </>
  );
}
