import { Link } from "react-router-dom";
import logo from "@/assets/zyraxis-logo.png";

const Footer = () => {
  return (
    <footer className="relative border-t border-border bg-card/30 mt-24">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent opacity-60" />
      <div className="container mx-auto py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Zyraxis Labs" className="h-10 w-10 object-contain" />
            <span className="font-display font-bold tracking-widest">
              ZYRAXIS <span className="text-neon">LABS</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            A next-generation tech studio where creativity meets intelligent engineering.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-neon mb-4">NAVIGATE</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest text-neon mb-4">CONNECT</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="https://wa.me/919361949941" target="_blank" rel="noopener noreferrer" className="hover:text-neon">
                WhatsApp · +91 93619 49941
              </a>
            </li>
            <li>Founded by Rino Sharjith R</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container mx-auto py-5 flex items-center justify-between text-xs font-mono text-muted-foreground">
          <span>© {new Date().getFullYear()} ZYRAXIS LABS</span>
          <span className="tracking-widest">FORGED · IN · CODE</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
