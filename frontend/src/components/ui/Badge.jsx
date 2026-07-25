import * as React from "react";
import { cn } from "../../lib/utils";

const badgeVariants = {
  default: "bg-indigo-600/20 text-indigo-300 border-indigo-500/30",
  secondary: "bg-slate-900/90 text-slate-300 border-slate-700/80",
  cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
  pink: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  amber: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  destructive: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  outline: "text-slate-200 border-white/10 bg-slate-950/60",
  mono: "font-mono-tag bg-slate-950/90 text-indigo-300 border-indigo-500/30",
};

function Badge({ className, variant = "default", ...props }) {
  const vClass = badgeVariants[variant] || badgeVariants.default;
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 backdrop-blur-md shadow-sm",
        vClass,
        className
      )}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
