import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-extrabold tracking-tight", light ? "text-white" : "text-slate-950")}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#6f8f72] text-white shadow-lg shadow-[#6f8f72]/20"><Sparkles size={18} /></span>
      {!compact && <span className="whitespace-nowrap">SmartBiz <span className="text-[#6f8f72]">AI</span></span>}
    </span>
  );
}
