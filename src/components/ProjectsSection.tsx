import { ProjectCard } from "@/components/ProjectCard";
import byblosLogo from "@/assets/byblos-logo.png";
import cradleRunLogo from "@/assets/cradle-run-logo.jpg";
import evolveLogo from "@/assets/evolve-logo.jpg";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="space-y-32">
        <ProjectCard
          title="Byblos"
          tagline="Instant online stores for Africa's entrepreneurs."
          description="Free shop link • WhatsApp order alerts • Delivery integration • Sales analytics • Full customization. Launch in minutes, no code, no cost."
          image={byblosLogo}
          imageAlt="Byblos logo featuring a stylish lion mascot representing African entrepreneurship"
          ctaText="Launch Your Store"
          ctaUrl="https://www.bybloshq.space"
          index={0}
        />
        
        <div className="flex items-center justify-center py-8">
          <div className="w-full max-w-md flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <img src={evolveLogo} alt="" className="w-8 h-8 opacity-50" />
            <div className="h-px flex-1 bg-border" />
          </div>
        </div>
        
        <ProjectCard
          title="Cradle Run"
          tagline="A 3000 km road trip across the cradle of mankind."
          description="5 days • Any road-legal car or bike • No racing, just shared meals, music, merch, and meaning."
          image={cradleRunLogo}
          imageAlt="Cradle Run logo with African footprint symbolizing the journey across the cradle of mankind"
          ctaText="Join the Journey"
          ctaUrl="https://cradlerun.site"
          index={1}
        />
      </div>
    </section>
  );
};
