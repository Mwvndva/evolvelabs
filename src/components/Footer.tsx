import { Mail, Phone, MapPin } from "lucide-react";
import evolveLogo from "@/assets/evolve-logo.jpg";

export const Footer = () => {
  return (
    <footer className="relative mt-32 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={evolveLogo} alt="Evolve Labs" className="w-10 h-10 opacity-80" />
              <div>
                <h3 className="text-xl font-bold">Evolve Labs</h3>
                <p className="text-sm text-muted-foreground">Engineering the Future of Being Human.</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3 text-sm md:text-right">
            <h4 className="text-base font-semibold mb-4">Get in Touch</h4>
            <div className="flex items-center gap-2 md:justify-end">
              <Mail className="h-4 w-4 text-foreground" />
              <a 
                href="mailto:evolveprojectke@gmail.com" 
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                evolveprojectke@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <Phone className="h-4 w-4 text-foreground" />
              <a 
                href="tel:+254111548797" 
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                +254 111 548797
              </a>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <MapPin className="h-4 w-4 text-foreground" />
              <span className="text-muted-foreground">Nairobi, Kenya</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 Evolve Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
