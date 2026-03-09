"use client";
import { citas } from "@/lib/mock-data";
import { Video, MapPin, Phone } from "lucide-react";

const days = [
  { label: "Lun 9", date: "2026-03-09" },
  { label: "Mar 10", date: "2026-03-10" },
  { label: "Mié 11", date: "2026-03-11" },
  { label: "Jue 12", date: "2026-03-12" },
  { label: "Vie 13", date: "2026-03-13" },
  { label: "Sáb 14", date: "2026-03-14" },
];

const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const typeIcon = { Virtual: Video, Presencial: MapPin, Llamada: Phone };
const typeColor = {
  Virtual: "bg-indigo-500/15 border-indigo-500/30 text-indigo-300",
  Presencial: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  Llamada: "bg-amber-500/15 border-amber-500/30 text-amber-300",
};

export default function CitasPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Citas</h2>
        <p className="text-slate-400 mt-1">Semana del 9 - 14 de Marzo 2026</p>
      </div>

      <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-[#2a2f45]">
              <div className="p-3" />
              {days.map((d) => (
                <div key={d.date} className="p-3 text-center border-l border-[#2a2f45]">
                  <div className="text-sm font-medium text-white">{d.label}</div>
                </div>
              ))}
            </div>

            {/* Time grid */}
            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-[80px_repeat(6,1fr)] border-b border-[#2a2f45]/50 min-h-[70px]">
                <div className="p-2 text-xs text-slate-500 text-right pr-3 pt-3">{hour}</div>
                {days.map((day) => {
                  const dayAppts = citas.filter((c) => c.fecha === day.date && c.horaInicio === hour);
                  return (
                    <div key={day.date} className="border-l border-[#2a2f45]/50 p-1 relative">
                      {dayAppts.map((appt) => {
                        const Icon = typeIcon[appt.tipo as keyof typeof typeIcon] || Video;
                        const color = typeColor[appt.tipo as keyof typeof typeColor] || typeColor.Virtual;
                        return (
                          <div key={appt.id} className={`rounded-lg border p-2 text-xs ${color} cursor-pointer hover:opacity-80 transition-opacity`}>
                            <div className="font-medium flex items-center gap-1">
                              <Icon size={12} />
                              {appt.titulo}
                            </div>
                            <div className="opacity-75 mt-0.5">{appt.horaInicio}-{appt.horaFin}</div>
                            <div className="opacity-60 mt-0.5 truncate">{appt.cliente}</div>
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
