"use client";
import { useState } from "react";
import { tareas as initialTareas, Priority } from "@/lib/mock-data";
import { CheckCircle2, Circle, Clock, Filter } from "lucide-react";

const priorityConfig: Record<Priority, { bg: string; dot: string }> = {
  Alta: { bg: "bg-red-500/10 text-red-400", dot: "bg-red-400" },
  Media: { bg: "bg-amber-500/10 text-amber-400", dot: "bg-amber-400" },
  Baja: { bg: "bg-blue-500/10 text-blue-400", dot: "bg-blue-400" },
};

export default function TareasPage() {
  const [tareas, setTareas] = useState(initialTareas);
  const [showCompleted, setShowCompleted] = useState(true);
  const [filterPriority, setFilterPriority] = useState<"Todas" | Priority>("Todas");

  const toggle = (id: number) => {
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)));
  };

  let filtered = showCompleted ? tareas : tareas.filter((t) => !t.completada);
  if (filterPriority !== "Todas") filtered = filtered.filter((t) => t.prioridad === filterPriority);

  const pending = tareas.filter((t) => !t.completada).length;
  const completed = tareas.filter((t) => t.completada).length;

  return (
    <div className="space-y-6 max-w-[1000px]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-white">Tareas</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">
            <span className="text-amber-400 font-semibold">{pending}</span> pendientes · <span className="text-emerald-400 font-semibold">{completed}</span> completadas
          </p>
        </div>
        <div className="flex gap-2">
          {(["Todas", "Alta", "Media", "Baja"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-2 rounded-xl text-[11px] font-medium transition-all ${
                filterPriority === p ? "bg-[#635bff]/10 text-[#635bff] ring-1 ring-[#635bff]/20" : "bg-[#141821] text-[#5b6478] border border-[#1e2433]"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="px-3 py-2 rounded-xl text-[11px] font-medium bg-[#141821] border border-[#1e2433] text-[#5b6478] hover:text-[#8892a8] transition-all"
          >
            {showCompleted ? "Ocultar hechas" : "Mostrar todas"}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((tarea) => {
          const cfg = priorityConfig[tarea.prioridad];
          return (
            <div
              key={tarea.id}
              className={`glass-card rounded-xl p-4 flex items-start gap-4 transition-all duration-200 ${
                tarea.completada ? "opacity-50" : ""
              }`}
            >
              <button onClick={() => toggle(tarea.id)} className="mt-0.5 shrink-0 transition-transform hover:scale-110">
                {tarea.completada ? (
                  <CheckCircle2 size={20} className="text-emerald-400" />
                ) : (
                  <Circle size={20} className="text-[#2a3144] hover:text-[#635bff] transition-colors" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className={`text-[13px] font-medium ${tarea.completada ? "line-through text-[#5b6478]" : "text-white"}`}>
                    {tarea.titulo}
                  </h3>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 ${cfg.bg}`}>
                    <span className={`w-1 h-1 rounded-full ${cfg.dot}`} />
                    {tarea.prioridad}
                  </span>
                </div>
                <p className="text-[12px] text-[#5b6478] mt-1">{tarea.descripcion}</p>
                <div className="flex items-center gap-4 mt-2 text-[11px] text-[#5b6478]">
                  <span className="flex items-center gap-1"><Clock size={11} /> {tarea.fechaLimite}</span>
                  <span className="px-2 py-0.5 bg-[#0f1219] rounded">{tarea.asignado}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
