import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import NeonButton from "@/components/NeonButton";
import { MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { FiLinkedin, FiInstagram } from "react-icons/fi";
import { toast } from "@/hooks/use-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the WhatsApp message
    const text = `Hello Zyraxis Labs,

My name is ${form.name}.
My email is ${form.email}.

Here is my project brief:
${form.message}`;

    // Encode the text for the URL
    const encodedText = encodeURIComponent(text);
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/919361949941?text=${encodedText}`, "_blank");
    
    // Optional: show a toast confirming the redirect
    toast({
      title: "Opening WhatsApp",
      description: "Redirecting you to complete the transmission...",
    });
    
    // Clear form
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at top, hsl(var(--neon)/0.15), transparent 60%)" }} />
        <div className="container mx-auto relative">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something extraordinary."
            subtitle="Tell us about your project — we'll get back within 24 hours."
          />
        </div>
      </section>

      <section className="pb-28">
        <div className="container mx-auto grid gap-10 lg:grid-cols-5">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="reveal bg-card/60 border border-border clip-chamfer p-8">
              <h3 className="font-display text-xl font-bold mb-6 text-neon">Direct channels</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center border border-neon/40 clip-chamfer-sm">
                    <MessageCircle className="h-5 w-5 text-neon" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">WhatsApp</div>
                    <a href="https://wa.me/919361949941" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-neon transition-colors">
                      +91 93619 49941
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center border border-neon/40 clip-chamfer-sm">
                    <Mail className="h-5 w-5 text-neon" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Gmail</div>
                    <a href="mailto:zyraxislabs@gmail.com" className="text-foreground hover:text-neon transition-colors">
                      zyraxislabs@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center border border-neon/40 clip-chamfer-sm">
                    <FiLinkedin className="h-5 w-5 text-neon" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">LinkedIn</div>
                    <a href="https://linkedin.com/company/zyraxislabs" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-neon transition-colors">
                      @zyraxislabs
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center border border-neon/40 clip-chamfer-sm">
                    <FiInstagram className="h-5 w-5 text-neon" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Instagram</div>
                    <a href="https://instagram.com/zyraxis_labs" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-neon transition-colors">
                      @zyraxis_labs
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center border border-neon/40 clip-chamfer-sm">
                    <MapPin className="h-5 w-5 text-neon" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Based</div>
                    <span className="text-foreground">India · Working Worldwide</span>
                  </div>
                </li>
              </ul>

              <div className="mt-8">
                <NeonButton href="https://wa.me/919361949941" external variant="solid" className="w-full">
                  <MessageCircle className="mr-2 h-4 w-4 inline" /> Chat on WhatsApp
                </NeonButton>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="reveal relative bg-card/60 border border-border clip-chamfer p-8 hairline"
            >
              <div className="absolute -top-3 left-6 bg-background px-3 font-mono text-[10px] tracking-widest text-neon">
                / SEND_TRANSMISSION
              </div>

              <div className="space-y-6 mt-2">
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full bg-background border border-border focus:border-neon outline-none px-4 py-3 text-foreground transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-2 w-full bg-background border border-border focus:border-neon outline-none px-4 py-3 text-foreground transition-colors"
                    placeholder="you@domain.com"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Project Brief</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-2 w-full bg-background border border-border focus:border-neon outline-none px-4 py-3 text-foreground transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center justify-center px-7 py-3 font-display text-sm tracking-[0.2em] uppercase bg-neon text-primary-foreground clip-chamfer-sm hover:shadow-[0_0_30px_hsl(var(--neon)/0.8)] transition-all"
                >
                  Transmit <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
