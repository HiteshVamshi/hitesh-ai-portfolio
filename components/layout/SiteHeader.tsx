import Link from "next/link";
import { Circle } from "lucide-react";
import { navigation } from "@/data/navigation";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-white/[0.03]">
            <Circle aria-hidden className="h-2.5 w-2.5 fill-accentGreen text-accentGreen" />
          </span>
          <span>Hitesh Vamshi</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {navigation.slice(0, 4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted transition hover:bg-white/[0.04] hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Button href="/contact" variant="secondary" showArrow={false}>
          Contact
        </Button>
      </nav>
    </header>
  );
}
