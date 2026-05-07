import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";
import { Search, PenTool, Hammer, Rocket, ArrowRight } from "lucide-react";
import logo from "@/assets/zyraxis-logo.png";
import NeonButton from "@/components/NeonButton";

const steps = [
  { icon: Search, title: "Discover", desc: "Deep dive into your goals, users, and business." },
  { icon: PenTool, title: "Design", desc: "Craft intuitive, brand-aligned experiences." },
  { icon: Hammer, title: "Build", desc: "Engineer with precision, speed, and scale." },
  { icon: Rocket, title: "Launch", desc: "Ship, measure, iterate — relentlessly." },
];

const Services = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-20 h-[520px] opacity-[0.07]"
        />
        <div className="container mx-auto relative">
          <SectionHeading
            eyebrow="Services"
            title="Disciplines of the forge."
            subtitle="From a single line of code to a complete digital ecosystem — every craft we offer is engineered to a premium standard."
          />
        </div>
      </section>

      {/* Services grid */}
      <section className="pb-24">
        <div className="container mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="reveal group relative bg-card/60 border border-border clip-chamfer p-8 overflow-hidden hover:border-neon transition-all hover:-translate-y-1"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "radial-gradient(circle at 30% 0%, hsl(var(--neon)/0.18), transparent 60%)" }}
                />
                <div className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-neon/20 to-transparent skew-x-12 group-hover:translate-x-[400%] transition-transform duration-1000" />

                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-14 w-14 items-center justify-center bg-background border border-neon/40 clip-chamfer-sm group-hover:border-neon group-hover:glow-neon transition-all">
                      <Icon className="h-7 w-7 text-neon" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground tracking-widest">
                      / 0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-neon transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    {s.description}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-2 h-px w-3 bg-neon flex-shrink-0" />
                        <span className="text-foreground/80">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 bg-card/20 border-y border-border">
        <div className="container mx-auto">
          <div className="reveal">
            <SectionHeading eyebrow="Process" title="How we work." align="center" />
          </div>

          <div className="relative mt-16">
            <div className="hidden md:block absolute top-12 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-neon to-transparent" />
            <div className="grid gap-8 md:grid-cols-4 relative">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="reveal flex flex-col items-center text-center">
                    <div className="relative flex h-24 w-24 items-center justify-center bg-background border border-neon clip-chamfer-sm glow-neon">
                      <Icon className="h-9 w-9 text-neon" />
                      <span className="absolute -top-3 -right-3 font-mono text-[10px] tracking-widest bg-background border border-neon px-2 py-0.5 text-neon">
                        0{i + 1}
                      </span>
                    </div>
                    <h4 className="mt-6 font-display text-lg font-bold">{s.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground max-w-[220px]">
                      {s.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto text-center reveal">
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-muted-foreground">Let's bring it to life with intelligent engineering.</p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <NeonButton to="/contact" variant="solid">
              Start a project <ArrowRight className="ml-2 h-4 w-4 inline" />
            </NeonButton>
            <NeonButton href="https://wa.me/919361949941" external variant="outline">
              Chat on WhatsApp
            </NeonButton>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
