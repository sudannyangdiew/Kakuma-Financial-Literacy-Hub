import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/kfl-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_ITEMS } from "./nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-earth text-earth-foreground shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link to="/" hash="home" className="flex items-center gap-3">
          <span className="rounded-sm bg-card p-1">
            <img src={logo.url} alt="Kakuma Financial Literacy Hub logo" className="h-12 w-12 object-contain" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-lg font-extrabold uppercase tracking-wide">Kakuma</span>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.3em] text-ochre">Financial Literacy Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="label-caps rounded-sm px-3 py-2 text-[0.75rem] text-earth-foreground/90 transition-colors hover:text-ochre"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="hero" className="hidden sm:inline-flex">
            <Link to="/" hash="donation">Donate</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-earth-foreground hover:bg-earth-foreground/10 hover:text-ochre xl:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-earth text-earth-foreground">
              <SheetHeader>
                <SheetTitle className="font-display text-earth-foreground">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-2" aria-label="Mobile">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.hash}
                    to="/"
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="label-caps rounded-sm px-3 py-3 text-earth-foreground hover:text-ochre"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
