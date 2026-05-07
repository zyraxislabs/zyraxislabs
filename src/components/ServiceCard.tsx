import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  className?: string;
}

const ServiceCard = ({ icon: Icon, title, description, index, className = "" }: ServiceCardProps) => {
  return (
    <div
      className={`reveal group relative bg-card/60 border border-border clip-chamfer p-7 overflow-hidden transition-all hover:border-neon hover:-translate-y-1 ${className}`}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(circle at 30% 0%, hsl(var(--neon)/0.18), transparent 60%)" }}
      />
      {/* shimmer */}
      <div className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-neon/15 to-transparent skew-x-12 translate-x-[-50%] group-hover:translate-x-[400%] transition-transform duration-1000" />

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex h-12 w-12 items-center justify-center bg-background border border-neon/40 clip-chamfer-sm group-hover:border-neon transition-colors">
            <Icon className="h-6 w-6 text-neon" />
          </div>
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            0{index}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold mb-3 group-hover:text-neon transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        <div className="mt-6 h-px bg-gradient-to-r from-neon/60 via-neon/10 to-transparent" />
      </div>
    </div>
  );
};

export default ServiceCard;
