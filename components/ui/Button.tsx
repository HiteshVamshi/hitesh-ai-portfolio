import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  showArrow = true,
  className
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-accentBlue focus:ring-offset-2 focus:ring-offset-background",
        variant === "primary" &&
          "bg-accentBlue text-slate-950 hover:bg-sky-300",
        variant === "secondary" &&
          "border border-border bg-white/[0.04] text-foreground hover:border-accentBlue/60 hover:bg-white/[0.07]",
        variant === "ghost" &&
          "text-muted hover:bg-white/[0.04] hover:text-foreground",
        className
      )}
    >
      {children}
      {showArrow ? <ArrowRight aria-hidden className="h-4 w-4" /> : null}
    </Link>
  );
}
