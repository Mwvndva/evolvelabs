import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import evolveLogo from "@/assets/evolve-logo.jpg";
import heroBackground from "@/assets/hero-background.jpg";

export const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 bg-background">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
        <div className="flex justify-center mb-8">
          <img 
            src={evolveLogo} 
            alt="Evolve Labs Logo" 
            className="w-32 h-32 md:w-40 md:h-40 animate-glow-pulse"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight">
          <span className="font-bold">Evolve Labs</span>
        </h1>
        
        <p className="text-2xl md:text-4xl lg:text-5xl font-light text-foreground/90 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Engineering the Future of Being Human.
        </p>
        
        <div className="pt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Button 
            onClick={scrollToProjects}
            size="lg"
            className="bg-primary hover:bg-primary/80 text-primary-foreground font-medium px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105 border-2 border-primary"
          >
            Discover Our Projects
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};
