"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Mail, Lock, ArrowRight, BarChart3, Users, Shield } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 800);
  };

  return (
    <div className="min-h-screen flex bg-[#07080d] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#635bff]/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#7c3aed]/5 rounded-full blur-[100px]" />
      </div>

      {/* Left side - Branding (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative">
        <div className="max-w-md px-12">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#635bff] to-[#7c3aed] flex items-center justify-center mb-8 shadow-xl shadow-[#635bff]/20">
            <Zap size={24} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight">
            Gestiona tus ventas con <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#635bff] to-[#a78bfa]">inteligencia</span>
          </h1>
          <p className="text-[#8892a8] mt-4 text-[15px] leading-relaxed">
            Kepler CRM te da visibilidad completa de tu pipeline, automatiza seguimientos y te ayuda a cerrar más negocios.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: BarChart3, text: "Reportes en tiempo real con métricas clave" },
              { icon: Users, text: "Gestión completa de leads y clientes" },
              { icon: Shield, text: "Datos seguros con encriptación de extremo a extremo" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#635bff]/10 flex items-center justify-center shrink-0">
                  <item.icon size={16} className="text-[#635bff]" />
                </div>
                <span className="text-[13px] text-[#8892a8]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center px-6 relative z-10">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#635bff] to-[#7c3aed] rounded-2xl mb-4 shadow-xl shadow-[#635bff]/20">
              <Zap size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Kepler CRM</h1>
          </div>

          <div className="glass-card rounded-2xl p-8 glow-accent">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white">Iniciar sesión</h2>
              <p className="text-[13px] text-[#5b6478] mt-1">Ingresa a tu cuenta para continuar</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[12px] font-medium text-[#8892a8] mb-1.5 block">Correo electrónico</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b6478]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@empresa.com"
                    className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-10 py-3 text-white text-[13px] placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 focus:ring-1 focus:ring-[#635bff]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#8892a8] mb-1.5 block">Contraseña</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b6478]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0f1219] border border-[#1e2433] rounded-xl px-10 py-3 text-white text-[13px] placeholder:text-[#3a4155] focus:outline-none focus:border-[#635bff]/50 focus:ring-1 focus:ring-[#635bff]/20 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[12px]">
                <label className="flex items-center gap-2 text-[#5b6478] cursor-pointer select-none">
                  <input type="checkbox" className="rounded border-[#1e2433] bg-[#0f1219] accent-[#635bff]" />
                  Recordarme
                </label>
                <a href="#" className="text-[#635bff] hover:text-[#7c6fff] font-medium transition-colors">¿Olvidaste tu contraseña?</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#635bff] to-[#7c3aed] text-white py-3 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-60 shadow-lg shadow-[#635bff]/20 mt-2"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Ingresar <ArrowRight size={15} /></>
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-[#3a4155] text-[11px] mt-5">
            Demo — ingresa cualquier dato para continuar
          </p>
        </div>
      </div>
    </div>
  );
}
