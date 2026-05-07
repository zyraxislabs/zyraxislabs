import { Link } from "react-router-dom";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  to?: string;
  href?: string;
  external?: boolean;
}

const base =
  "group relative inline-flex items-center justify-center px-7 py-3 font-display text-sm tracking-[0.2em] uppercase transition-all clip-chamfer-sm";

const variants: Record<Variant, string> = {
  solid:
    "bg-neon text-primary-foreground hover:shadow-[0_0_30px_hsl(var(--neon)/0.8)] hover:-translate-y-0.5",
  outline:
    "border border-neon text-neon bg-transparent hover:bg-neon/10 hover:shadow-[0_0_24px_hsl(var(--neon)/0.6)] hover:-translate-y-0.5",
};

const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ className, variant = "solid", to, href, external, children, ...rest }, ref) => {
    const cls = cn(base, variants[variant], className);
    const inner = (
      <>
        <span className="relative z-10">{children}</span>
        <span className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -inset-y-2 -left-1/3 w-1/3 bg-white/20 blur-md skew-x-12 -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700" />
        </span>
      </>
    );

    if (to) {
      return (
        <Link to={to} className={cls}>
          {inner}
        </Link>
      );
    }
    if (href) {
      return (
        <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={cls}>
          {inner}
        </a>
      );
    }
    return (
      <button ref={ref} className={cls} {...rest}>
        {inner}
      </button>
    );
  }
);
NeonButton.displayName = "NeonButton";

export default NeonButton;
