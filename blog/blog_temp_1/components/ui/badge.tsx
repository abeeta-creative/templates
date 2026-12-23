import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors",
        variant === "default" && "text-accent",
        variant === "accent" &&
          "bg-accent-soft text-accent px-2.5 py-1 rounded-[2px]",
        variant === "outline" &&
          "border border-border text-muted px-2.5 py-1 rounded-[2px]",
        className
      )}
      {...props}
    />
  );
}
