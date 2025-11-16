import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  ctaUrl: string;
  index: number;
}

export const ProjectCard = ({
  title,
  tagline,
  description,
  image,
  imageAlt,
  ctaText,
  ctaUrl,
  index,
}: ProjectCardProps) => {
  return (
    <div 
      className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center animate-fade-up"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
        <div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">
            {tagline}
          </p>
        </div>
        
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <Button 
          asChild
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-5 text-base rounded-lg transition-all duration-300 hover:scale-105 group"
        >
          <a href={ctaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center">
            {ctaText}
            <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
      
      <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-xl transition-shadow duration-500 border border-border">
          <img 
            src={image} 
            alt={imageAlt}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
};
