import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full text-sm font-medium transition-all focus-visible:outline-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm hover:shadow-md",
        secondary: "bg-amber-500 text-stone-900 hover:bg-amber-600 shadow-sm hover:shadow-md",
        outline: "border border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300",
        ghost: "hover:bg-stone-100",
      },
      size: { default: "h-10 px-6", sm: "h-8 px-4", lg: "h-12 px-8", icon: "h-10 w-10" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
