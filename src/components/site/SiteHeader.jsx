import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Image } from "@/components/ui/image";
import { SITE, IMAGES } from "@/lib/site-config";
import PlayStoreButton from "@/components/site/PlayStoreButton";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-forest transition-shadow duration-300",
        scrolled ? "shadow-[0_1px_0_0_rgba(214,217,200,0.14),0_18px_40px_-28px_rgba(0,0,0,0.9)]" : "shadow-none",
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to={SITE.routes.home} aria-label="Nature's Grace — home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-cream">
            <Image src={IMAGES.logo} alt="Nature's Grace logo" className="h-full w-full object-cover" />
          </span>
          <span className="hidden font-heading text-[1.1rem] leading-none text-cream sm:block">
            Nature's Grace
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {SITE.nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item.to) ? "page" : undefined}
              className={cn(
                "py-2 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300",
                isActive(item.to) ? "text-gold" : "text-cream/75 hover:text-cream",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <PlayStoreButton variant="cream" className="min-h-[42px] px-4 py-2" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-12 w-12 items-center justify-center rounded-[8px] text-cream transition-colors hover:bg-cream/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-navigation" className="border-t border-cream/15 bg-forest px-5 pb-7 pt-3 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {SITE.nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex min-h-[48px] items-center border-b border-cream/10 text-[12px] uppercase tracking-[0.2em]",
                  isActive(item.to) ? "text-gold" : "text-cream/80",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <PlayStoreButton variant="cream" className="mt-6 w-full" />
        </div>
      ) : null}
    </header>
  );
}