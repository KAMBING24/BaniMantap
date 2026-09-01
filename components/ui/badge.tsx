import * as React from "react";
import { cn } from "@/lib/utils";
const variants: Record<string, string> = {
  default: "bg-emerald-700 text-white",
  secondary: "bg-amber-100 text-amber-900",
  outline: "border border-slate-200",
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
};
export function Badge({ variant = "default", className, ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: keyof typeof variants }) {
  return <div className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", variants[variant], className)} {...props} />;
}
