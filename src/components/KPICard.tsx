import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  index?: number;
}

export default function KPICard({ title, value, change, changeType = "neutral", icon: Icon, iconBg, iconColor, index = 0 }: Props) {
  return (
    <div
      className={`glass-card rounded-2xl p-5 transition-all duration-300 group cursor-default animate-fade-in opacity-0 stagger-${index + 1}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg} transition-transform duration-300 group-hover:scale-110`}>
          <Icon size={18} className={iconColor} strokeWidth={2} />
        </div>
        {change && (
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
            changeType === "up" ? "bg-emerald-500/10 text-emerald-400" :
            changeType === "down" ? "bg-red-500/10 text-red-400" :
            "bg-[#1e2433] text-[#5b6478]"
          }`}>
            {changeType === "up" ? "↑" : changeType === "down" ? "↓" : "•"} {change}
          </span>
        )}
      </div>
      <p className="text-[26px] font-bold text-white tracking-tight leading-none">{value}</p>
      <p className="text-[12px] text-[#5b6478] mt-1.5 font-medium">{title}</p>
    </div>
  );
}
