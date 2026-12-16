import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] px-6 text-[12px] font-medium uppercase tracking-[0.16em] transition-all duration-300";

const variants = {
  solid: "bg-forest text-cream hover:bg-forest-light",
  outline: "border border-forest/25 text-forest hover:border-forest/50 hover:bg-forest/5",
  gold: "bg-gold text-forest hover:bg-gold-soft",
  ghostLight: "border border-cream/30 text-cream hover:bg-cream/10",
};

export default function ActionLink({ to, href, variant = "solid", className = "", children, ...rest }) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...rest}>
      {children}
    </Link>
  );
}