"use client";
import { useState } from "react";
import { tareas as initialTareas, Priority } from "@/lib/mock-data";
import { CheckCircle2, Circle, Clock } from "lucide-react";

const priorityColors: Record<Priority, string> = {
  Alta: "bg-red-500/15 text-red-400 border-red-500/20",
  Media: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Baja: "bg-blue-500/15 text-blue-400 border-blue-500/20",
};

export default function TareasPage() {
  const [tareas, setTareas] = useState(initialTareas);
  const [showCompleted, setShowCompleted] = useState(true);

  const toggle = (id: number) => {
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)));
  };

  const filtered = showCompleted ? tareas : tareas.filter((t) => !t.completada);
  const pending = tareas.filter((t) => !t.completada).length;
  const completed = tareas.filter((t) => t.completada).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Tareas</h2>
          <p className="text-slate-400 mt-1">{pending} pendientes · {completed} completadas</p>
        </div>
        <button
          onClick={() => setShowCompleted(!showCompleted)}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-[#1e2235] border border-[#2a2f45] text-slate-400 hover:text-white transition-all"
        >
          {showCompleted ? "Ocultar completadas" : "Mostrar todas"}
        </button>
      </div>

      <div className="space-y-2">
        {filtered.map((tarea) => (
          <div
            key={tarea.id}
            className={`bg-[#1e2235] rounded-xl border border-[#2a2f45] p-4 flex items-start gap-4 hover:border-[#3a3f55] transition-all ${
              tarea.completada ? "opacity-60" : ""
            }`}
          >
            <button onClick={() => toggle(tarea.id)} className="mt-0.5 shrink-0">
              {tarea.completada ? (
                <CheckCircle2 size={22} className="text-emerald-400" />
              ) : (
                <Circle size={22} className="text-slate-500 hover:text-indigo-400 transition-colors" />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className={`font-medium ${tarea.completada ? "line-through text-slate-500" : "text-white"}`}>
                  {tarea.titulo}
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${priorityColors[tarea.prioridad]}`}>
                  {tarea.prioridad}
                </span>
              </div>
              <p className="text-slate-400 text-sm mt-1">{tarea.descripcion}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Clock size={12} /> {tarea.fechaLimite}</span>
                <span>{tarea.asignado}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
