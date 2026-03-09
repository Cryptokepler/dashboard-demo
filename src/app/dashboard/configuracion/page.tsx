"use client";
import { useState } from "react";
import { User, Bell, Shield, Palette, Globe, Save } from "lucide-react";

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-10 h-[22px] rounded-full transition-colors duration-200 ${enabled ? "bg-[#635bff]" : "bg-[#1e2433]"}`}
    >
      <div className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${enabled ? "left-[22px]" : "left-[3px]"}`} />
    </button>
  );
}

export default function ConfiguracionPage() {
  const [notifs, setNotifs] = useState({ email: true, push: true, leads: true, tareas: false, reportes: true, citas: true });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-[800px]">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-[22px] font-bold text-white">Configuración</h2>
          <p className="text-[13px] text-[#5b6478] mt-0.5">Gestiona tu perfil y preferencias</p>
        </div>
        <button
          onClick={handleSave}
          className={`px-4 py-2.5 rounded-xl text-[12px] font-semibold flex items-center gap-1.5 transition-all shadow-lg ${
            saved
              ? "bg-emerald-500/20 text-emerald-400 shadow-emerald-500/10"
              : "bg-gradient-to-r from-[#635bff] to-[#7c3aed] text-white shadow-[#635bff]/15"
          }`}
        >
          <Save size={14} /> {saved ? "Guardado ✓" : "Guardar cambios"}
        </button>
      </div>

      {/* Profile */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <User size={17} className="text-[#635bff]" />
          <h3 className="text-[14px] font-semibold text-white">Perfil</h3>
        </div>

        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#635bff] to-[#7c3aed] flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-[#635bff]/20">JP</div>
          <div>
            <p className="text-[15px] font-semibold text-white">Juan Pérez</p>
            <p className="text-[12px] text-[#5b6478]">Director Comercial</p>
            <button className="text-[11px] text-[#635bff] font-medium mt-1 hover:text-[#7c6fff] transition-colors">Cambiar foto</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Nombre completo", value: "Juan Pérez", type: "text" },
            { label: "Correo electrónico", value: "juan@empresa.com", type: "email" },
            { label: "Teléfono", value: "+52 55 1234 5678", type: "tel" },
            { label: "Cargo", value: "Director Comercial", type: "text" },
          ].map((field) => (
            <div key={field.label}>
              <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">{field.label}</label>
              <input
                type={field.type}
                defaultValue={field.value}
                className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#635bff]/50 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Bell size={17} className="text-amber-400" />
          <h3 className="text-[14px] font-semibold text-white">Notificaciones</h3>
        </div>

        <div className="space-y-4">
          {[
            { key: "email" as const, label: "Notificaciones por email", desc: "Recibe resúmenes diarios en tu correo" },
            { key: "push" as const, label: "Notificaciones push", desc: "Alertas en tiempo real en el navegador" },
            { key: "leads" as const, label: "Nuevos leads", desc: "Aviso cuando se registra un lead nuevo" },
            { key: "tareas" as const, label: "Recordatorio de tareas", desc: "Alerta antes de la fecha límite" },
            { key: "reportes" as const, label: "Reportes semanales", desc: "Resumen de métricas cada lunes" },
            { key: "citas" as const, label: "Recordatorio de citas", desc: "15 minutos antes de cada cita" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-1">
              <div>
                <p className="text-[13px] font-medium text-white">{item.label}</p>
                <p className="text-[11px] text-[#5b6478]">{item.desc}</p>
              </div>
              <Toggle enabled={notifs[item.key]} onToggle={() => setNotifs({ ...notifs, [item.key]: !notifs[item.key] })} />
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Shield size={17} className="text-emerald-400" />
          <h3 className="text-[14px] font-semibold text-white">Seguridad</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Contraseña actual</label>
            <input type="password" placeholder="••••••••" className="w-full max-w-sm bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 transition-all" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-sm sm:max-w-none">
            <div>
              <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Nueva contraseña</label>
              <input type="password" placeholder="••••••••" className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 transition-all" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Confirmar contraseña</label>
              <input type="password" placeholder="••••••••" className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 transition-all" />
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Palette size={17} className="text-[#635bff]" />
          <h3 className="text-[14px] font-semibold text-white">Preferencias</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Idioma</label>
            <select className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#635bff]/50 transition-all appearance-none">
              <option>Español (México)</option>
              <option>Español (España)</option>
              <option>English</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Zona horaria</label>
            <select className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#635bff]/50 transition-all appearance-none">
              <option>América/Ciudad de México (UTC-6)</option>
              <option>América/Bogotá (UTC-5)</option>
              <option>América/Buenos Aires (UTC-3)</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Formato de moneda</label>
            <select className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#635bff]/50 transition-all appearance-none">
              <option>MXN ($)</option>
              <option>USD ($)</option>
              <option>EUR (€)</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#5b6478] uppercase tracking-wider mb-1.5 block">Formato de fecha</label>
            <select className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-[#635bff]/50 transition-all appearance-none">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
