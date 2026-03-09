import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  color: string;
}

export default function KPICard({ title, value, change, changeType = "neutral", icon: Icon, color }: Props) {
  return (
    <div className="bg-[#1e2235] rounded-xl border border-[#2a2f45] p-5 hover:border-[#3a3f55] transition-all group">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {change && (
            <p className={`text-xs font-medium ${changeType === "up" ? "text-emerald-400" : changeType === "down" ? "text-red-400" : "text-slate-400"}`}>
              {changeType === "up" ? "↑" : changeType === "down" ? "↓" : ""} {change}
            </p>
          )}
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </div>
  );
}
