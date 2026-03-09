"use client";
import { citas } from "@/lib/mock-data";
import { Video, MapPin, Phone, ChevronLeft, ChevronRight } from "lucide-react";

const days = [
  { label: "Lun", num: "9", date: "2026-03-09", today: true },
  { label: "Mar", num: "10", date: "2026-03-10", today: false },
  { label: "Mié", num: "11", date: "2026-03-11", today: false },
  { label: "Jue", num: "12", date: "2026-03-12", today: false },
  { label: "Vie", num: "13", date: "2026-03-13", today: false },
  { label: "Sáb", num: "14", date: "2026-03-14", today: false },
];

const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const typeConfig: Record<string, { icon: typeof Video; color: string; bg: string }> = {
  Virtual: { icon: Video, color: "text-[#635bff]", bg: "bg-[#635bff]/8 border-[#635bff]/15" },
  Presencial: { icon: MapPin, color: "text-emerald-400", bg: "bg-emerald-500/8 border-emerald-500/15" },
  Llamada: { icon: Phone, color: "text-amber-400", bg: "bg-amber-500/8 border-amber-500/15" },
};

export default function CitasPage() {
  return (
    <div className="space-y-6 max-w-[1400px]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-white">Citas</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">Semana del 9 – 14 de Marzo 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg bg-[#141821] border border-[#1e2433] text-[#5b6478] hover:text-white transition-all"><ChevronLeft size={16} /></button>
          <span className="text-[13px] font-medium text-white px-3">Marzo 2026</span>
          <button className="p-2 rounded-lg bg-[#141821] border border-[#1e2433] text-[#5b6478] hover:text-white transition-all"><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-[#1e2433]">
              <div className="p-3" />
              {days.map((d) => (
                <div key={d.date} className="p-3 text-center border-l border-[#1e2433]">
                  <p className="text-[11px] text-[#5b6478] font-medium">{d.label}</p>
                  <p className={`text-[18px] font-bold mt-0.5 ${d.today ? "text-[#635bff]" : "text-white"}`}>
                    {d.num}
                  </p>
                  {d.today && <div className="w-1 h-1 rounded-full bg-[#635bff] mx-auto mt-1" />}
                </div>
              ))}
            </div>

            {/* Grid */}
            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-[70px_repeat(6,1fr)] border-b border-[#1e2433]/40 min-h-[72px]">
                <div className="px-3 pt-3 text-[11px] text-[#5b6478] text-right font-medium">{hour}</div>
                {days.map((day) => {
                  const dayAppts = citas.filter((c) => c.fecha === day.date && c.horaInicio === hour);
                  return (
                    <div key={day.date} className="border-l border-[#1e2433]/40 p-1">
                      {dayAppts.map((appt) => {
                        const cfg = typeConfig[appt.tipo] || typeConfig.Virtual;
                        const Icon = cfg.icon;
                        return (
                          <div key={appt.id} className={`rounded-lg border p-2 text-[11px] ${cfg.bg} cursor-pointer hover:opacity-80 transition-all`}>
                            <div className={`font-semibold flex items-center gap-1 ${cfg.color}`}>
                              <Icon size={11} />
                              {appt.titulo}
                            </div>
                            <div className="text-[#5b6478] mt-0.5">{appt.horaInicio}–{appt.horaFin}</div>
                            <div className="text-[#5b6478] mt-0.5 truncate opacity-75">{appt.cliente}</div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
