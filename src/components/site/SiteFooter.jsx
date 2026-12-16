import { Link } from "@tanstack/react-router";
import { Facebook } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SITE, IMAGES } from "@/lib/site-config";
import Container from "@/components/site/Container";

const linkClass =
  "inline-flex min-h-[40px] items-center text-[13px] text-cream/70 transition-colors duration-300 hover:text-gold";

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-cream">
                <Image src={IMAGES.logo} alt="Nature's Grace logo" className="h-full w-full object-cover" />
              </span>
              <span className="font-heading text-[1.15rem] leading-none text-cream">Nature's Grace</span>
            </div>
            <p className="mt-5 max-w-xs text-[13px] leading-[1.75] text-cream/65">{SITE.tagline}</p>
          </div>

          <div>
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-gold">Navigate</h2>
            <ul className="mt-4 space-y-1">
              {SITE.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-gold">Download</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Google Play
                </a>
              </li>
              <li>
                <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Facebook className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] uppercase tracking-[0.22em] text-gold">Legal</h2>
            <ul className="mt-4 space-y-1">
              {SITE.legal.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-[11px] uppercase tracking-[0.16em] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.copyrightYear} Nature's Grace</p>
          <p>Made for mindful living</p>
        </div>
      </Container>
    </footer>
  );
}