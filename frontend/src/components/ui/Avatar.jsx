import * as React from "react";
import { cn } from "../../lib/utils";

const Avatar = React.forwardRef(({ className, src, alt, isVerified, fallback = "U", size = "default", ...props }, ref) => {
  const sizeClasses = {
    sm: "w-8 h-8 rounded-xl",
    default: "w-10 h-10 rounded-2xl",
    lg: "w-14 h-14 rounded-2xl",
    xl: "w-24 h-24 lg:w-28 lg:h-28 rounded-3xl",
  };

  const sClass = sizeClasses[size] || sizeClasses.default;

  return (
    <div className={cn("relative inline-block", className)} ref={ref} {...props}>
      <img
        src={src || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
        alt={alt || "Avatar"}
        className={cn("object-cover border border-indigo-500/40 shadow-md", sClass)}
      />
      {isVerified === 1 && (
        <span
          className="absolute -bottom-1 -right-1 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center font-bold text-[10px] shadow"
          style={{ width: size === 'xl' ? '28px' : '18px', height: size === 'xl' ? '28px' : '18px' }}
          title="Verified Creator"
        >
          ✓
        </span>
      )}
    </div>
  );
});
Avatar.displayName = "Avatar";

export { Avatar };
