import { Code2, Smartphone, Bot, Palette, PenTool, LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  bullets: string[];
}

export const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    short: "Modern, responsive, scalable websites engineered for growth.",
    description:
      "We craft modern, responsive, and scalable websites with a relentless focus on performance, UI/UX, and business growth.",
    bullets: ["Performance-first architecture", "Pixel-precise UI/UX", "Built to scale with your business"],
  },
  {
    icon: Smartphone,
    title: "Application Development",
    short: "Android, iOS and cross-platform apps with high performance.",
    description:
      "Native and cross-platform applications for Android & iOS — engineered with clean design and uncompromising performance.",
    bullets: ["Android · iOS · Cross-platform", "Clean, intuitive design", "Optimized for speed"],
  },
  {
    icon: Bot,
    title: "AI Automation",
    short: "Smart workflows, chatbots, and AI systems that scale.",
    description:
      "Smart workflows, intelligent chatbots, and end-to-end automation systems that improve business efficiency using AI.",
    bullets: ["Workflow automation", "AI chatbots & assistants", "Custom AI integrations"],
  },
  {
    icon: Palette,
    title: "Graphic Designing",
    short: "Creative visuals, branding materials, and modern UI design.",
    description:
      "Creative visuals, branding materials, and UI designs — modern, aesthetic, and crafted to communicate.",
    bullets: ["Brand visuals & collateral", "UI / digital design", "Modern aesthetic systems"],
  },
  {
    icon: PenTool,
    title: "Logo Designing",
    short: "Unique, meaningful logos that tell your brand story.",
    description:
      "Unique, meaningful, and professional logos with deep focus on brand identity and storytelling.",
    bullets: ["Identity & storytelling", "Versatile mark systems", "Print & digital ready"],
  },
];
