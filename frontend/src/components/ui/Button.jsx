import * as React from "react";
import { cn } from "../../lib/utils";

const buttonVariants = {
  variant: {
    default: "bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/20",
    gradient: "gradient-btn text-white font-bold shadow-lg shadow-indigo-600/30",
    gradientCyan: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold shadow-lg shadow-cyan-500/30 hover:scale-[1.02]",
    destructive: "bg-rose-600 text-white hover:bg-rose-500 shadow-sm",
    outline: "border border-white/10 bg-slate-900/60 hover:bg-slate-800 text-slate-200 hover:text-white backdrop-blur-md",
    secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/80",
    ghost: "hover:bg-slate-800/80 text-slate-300 hover:text-white",
    link: "text-cyan-400 underline-offset-4 hover:underline",
  },
  size: {
    default: "h-10 px-4 py-2 text-xs font-bold rounded-xl",
    sm: "h-8 px-3 text-[11px] font-semibold rounded-lg",
    lg: "h-12 px-8 text-sm font-extrabold rounded-2xl",
    icon: "h-9 w-9 rounded-xl flex items-center justify-center",
  },
};

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const vClass = buttonVariants.variant[variant] || buttonVariants.variant.default;
    const sClass = buttonVariants.size[size] || buttonVariants.size.default;

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap font-outfit transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 active:scale-98 cursor-pointer",
          vClass,
          sClass,
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
