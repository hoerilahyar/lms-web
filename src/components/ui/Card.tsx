import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export function Card({ title, className, children, ...rest }: CardProps) {
  return (
    <div {...rest} className={cn("rounded-xl border border-foreground/15 p-5", className)}>
      {title && <h2 className="mb-4 font-semibold">{title}</h2>}
      {children}
    </div>
  );
}
