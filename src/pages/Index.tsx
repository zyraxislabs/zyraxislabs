import Layout from "@/components/Layout";
import HeroParticles from "@/components/HeroParticles";
import NeonButton from "@/components/NeonButton";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react";
import logo from "@/assets/zyraxis-logo.png";

const stats = [
  { k: "50+", v: "Projects Delivered" },
  { k: "30+", v: "Happy Clients" },
  { k: "20+", v: "Technologies" },
  { k: "24/7", v: "Engineering" },
];

const Index = () => {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <HeroParticles />

        {/* perspective grid floor */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-50"
          style={{
            background:
              "linear-gradient(to top, hsl(var(--background)) 0%, transparent 100%), repeating-linear-gradient(0deg, transparent 0 39px, hsl(var(--neon)/0.25) 39px 40px), repeating-linear-gradient(90deg, transparent 0 39px, hsl(var(--neon)/0.18) 39px 40px)",
            transform: "perspective(800px) rotateX(60deg)",
            transformOrigin: "bottom",
          }}
        />

        {/* glow orbs */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-40 blur-3xl" style={{ background: "hsl(var(--neon)/0.5)" }} />
        <div className="pointer-events-none absolute bottom-10 right-10 h-80 w-80 rounded-full opacity-30 blur-3xl" style={{ background: "hsl(var(--primary-glow)/0.6)" }} />

        <div className="container mx-auto relative z-10 pt-32 pb-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6 animate-fade-in">
              <span className="h-px w-10 bg-neon" />
              <span className="font-mono text-xs tracking-[0.4em] text-neon uppercase">
                ZYRAXIS · LABS · SYS_01
              </span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.05] animate-fade-in">
              Engineering the <br />
              <span className="text-gradient-neon">Future</span> with{" "}
              <span className="text-gradient-neon">Intelligence</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-in">
              We build intelligent digital solutions through{" "}
              <span className="text-foreground">Websites</span>,{" "}
              <span className="text-foreground">Applications</span> and{" "}
              <span className="text-foreground">AI Automation</span>.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-fade-in">
              <NeonButton to="/services" variant="solid">
                Explore Services <ArrowRight className="ml-2 h-4 w-4 inline" />
              </NeonButton>
              <NeonButton to="/contact" variant="outline">
                Contact Us
              </NeonButton>
            </div>

            <div className="mt-12 flex items-center gap-6 font-mono text-xs text-muted-foreground tracking-widest">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 bg-neon animate-pulse" /> SYSTEM ONLINE
              </span>
              <span>v.2026.05</span>
            </div>
          </div>

          {/* Dragon */}
          <div className="lg:col-span-5 relative animate-slide-in-right">
            <div className="relative aspect-square max-w-[520px] mx-auto">
              {/* glow ring behind */}
              <div className="absolute inset-8 rounded-full opacity-70 blur-3xl" style={{ background: "radial-gradient(circle, hsl(var(--neon)/0.55), transparent 65%)" }} />
              {/* hex frame */}
              <div className="absolute inset-0 border border-neon/40 clip-chamfer" />
              <div className="absolute inset-2 border border-neon/20 clip-chamfer" />
              <img
                src={logo}
                alt="Zyraxis Labs dragon emblem"
                className="relative z-10 h-full w-full object-contain animate-float animate-eye"
              />
              {/* corner ticks */}
              <span className="absolute top-0 left-0 h-4 w-4 border-l-2 border-t-2 border-neon" />
              <span className="absolute top-0 right-0 h-4 w-4 border-r-2 border-t-2 border-neon" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-l-2 border-b-2 border-neon" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-r-2 border-b-2 border-neon" />
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="font-mono text-[10px] tracking-[0.4em]">SCROLL </span>
          <ChevronDown className="h-4 w-4 animate-bounce text-neon" />
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="relative py-28">
        <div className="container mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 reveal">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-12 w-1 bg-neon glow-neon" />
              <span className="font-mono text-xs tracking-[0.3em] text-neon uppercase">About</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Where creativity meets <span className="text-gradient-neon">intelligent engineering</span>.
            </h2>
          </div>
          <div className="lg:col-span-7 reveal">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Zyraxis Labs is a next-generation tech solutions company where creativity meets intelligent engineering.
              We forge digital products with the precision of an architect and the imagination of an artist —
              built for performance, designed for impact.
            </p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.v} className="border-l border-neon/40 pl-4">
                  <div className="font-mono font-bold text-2xl text-neon">{s.k}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mt-1">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="relative py-28 bg-card/20 border-y border-border">
        <div className="container mx-auto">
          <div className="reveal">
            <SectionHeading
              eyebrow="Capabilities"
              title="What we forge"
              subtitle="Five disciplines, one vision — engineered to elevate your brand and your business."
              align="center"
            />
          </div>

          {/* asymmetric grid */}
          <div className="mt-16 grid gap-6 md:grid-cols-6">
            <ServiceCard {...iconize(services[0])} index={1} className="md:col-span-3" />
            <ServiceCard {...iconize(services[1])} index={2} className="md:col-span-3" />
            <ServiceCard {...iconize(services[2])} index={3} className="md:col-span-2" />
            <ServiceCard {...iconize(services[3])} index={4} className="md:col-span-2" />
            <ServiceCard {...iconize(services[4])} index={5} className="md:col-span-2" />
          </div>

          <div className="mt-12 text-center reveal">
            <NeonButton to="/services" variant="outline">
              View all services <ArrowRight className="ml-2 h-4 w-4 inline" />
            </NeonButton>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid animate-grid-drift opacity-40" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, hsl(var(--neon)/0.18), transparent 60%)" }} />
        <div className="container mx-auto relative text-center reveal">
          <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight">
            Ready to <span className="text-gradient-neon">forge the future?</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
            Let's talk about your next intelligent product.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <NeonButton href="https://wa.me/919361949941" external variant="solid">
              <MessageCircle className="mr-2 h-4 w-4 inline" /> Chat on WhatsApp
            </NeonButton>
            <NeonButton to="/contact" variant="outline">Contact Us</NeonButton>
          </div>
        </div>
      </section>
    </Layout>
  );
};

// helper to map service data shape to ServiceCard props
const iconize = (s: typeof services[number]) => ({
  icon: s.icon,
  title: s.title,
  description: s.short,
});

export default Index;
