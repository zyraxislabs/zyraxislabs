import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Eye, Target, Sparkles, Cpu, Shield, Zap, Mail, MessageCircle } from "lucide-react";
import logo from "@/assets/zyraxis-logo.png";
import founderimg from "@/assets/founder.png";

const values = [
  { icon: Sparkles, label: "Innovation" },
  { icon: Cpu, label: "Intelligence" },
  { icon: Zap, label: "Craft" },
  { icon: Shield, label: "Trust" },
];

const About = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="container mx-auto relative">
          <SectionHeading
            eyebrow="About"
            title="A futuristic studio for the next era of digital."
            subtitle="Zyraxis Labs is a futuristic tech company focused on innovation and creativity. We blend design, engineering, and artificial intelligence to forge products that move industries forward."
          />
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="pb-24">
        <div className="container mx-auto grid gap-6 md:grid-cols-2">
          <div className="reveal relative bg-card/60 border border-border clip-chamfer p-10 overflow-hidden hover:border-neon transition-colors group">
            <div className="absolute top-0 right-0 h-24 w-24 opacity-20 group-hover:opacity-40 transition-opacity" style={{ background: "radial-gradient(circle, hsl(var(--neon)), transparent 70%)" }} />
            <Eye className="h-10 w-10 text-neon mb-5" />
            <h3 className="font-display text-2xl font-bold mb-3">Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become a global force in intelligent digital engineering — a studio where ambitious
              ideas are forged into category-defining products that feel inevitable.
            </p>
          </div>
          <div className="reveal relative bg-card/60 border border-border clip-chamfer p-10 overflow-hidden hover:border-neon transition-colors group">
            <div className="absolute top-0 right-0 h-24 w-24 opacity-20 group-hover:opacity-40 transition-opacity" style={{ background: "radial-gradient(circle, hsl(var(--neon)), transparent 70%)" }} />
            <Target className="h-10 w-10 text-neon mb-5" />
            <h3 className="font-display text-2xl font-bold mb-3">Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To craft beautifully engineered web, mobile, and AI experiences that empower
              businesses to operate smarter, scale faster, and stand apart.
            </p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24 bg-card/20 border-y border-border">
        <div className="container mx-auto">
          <div className="reveal">
            <SectionHeading eyebrow="Founder" title="The mind behind the forge." align="center" />
          </div>

          <div className="mt-16 max-w-4xl mx-auto reveal">
            <div className="relative bg-card border border-border clip-chamfer p-1 hairline">
              <div className="grid md:grid-cols-3 gap-8 p-8 md:p-10">
                {/* Founder portrait */}
                <div className="relative aspect-square bg-background border border-neon/40 clip-chamfer-sm overflow-hidden flex items-center justify-center group">
                  <div className="absolute inset-0 opacity-60 blur-2xl group-hover:opacity-80 transition-opacity" style={{ background: "radial-gradient(circle, hsl(var(--neon)/0.5), transparent 70%)" }} />
                  <img src={founderimg} alt="Founder portrait" className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>

                <div className="md:col-span-2">
                  <span className="font-mono text-xs tracking-[0.3em] text-neon uppercase">Founder & CEO</span>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
                    Rino Sharjith R
                  </h3>
                  <div className="mt-4 h-px w-16 bg-neon" />
                  <p className="mt-5 text-muted-foreground leading-relaxed">
                    Founder and architect of Zyraxis Labs. Rino leads the studio's vision
                    across product strategy, design, and engineering — driven by a belief that
                    great software should feel inevitable, intelligent, and unmistakably crafted.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://wa.me/919361949941"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-neon text-neon px-4 py-2 clip-chamfer-sm text-sm hover:bg-neon/10 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                    <a
                      href="mailto:rinosharjith05@gmail.com"
                      className="inline-flex items-center gap-2 border border-border text-foreground px-4 py-2 clip-chamfer-sm text-sm hover:border-neon transition-colors"
                    >
                      <Mail className="h-4 w-4" /> Gmail
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="reveal">
            <SectionHeading eyebrow="Values" title="What we stand for." align="center" />
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.label} className="reveal flex flex-col items-center text-center bg-card/40 border border-border p-8 clip-chamfer hover:border-neon transition-colors">
                  <Icon className="h-8 w-8 text-neon mb-4" />
                  <span className="font-display tracking-widest text-sm uppercase">{v.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
