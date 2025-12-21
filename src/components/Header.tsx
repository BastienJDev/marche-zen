import { Check } from "lucide-react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          {/* Logo document avec check - représente les démarches validées */}
          <div className="relative w-9 h-10 transition-transform group-hover:scale-105">
            {/* Document de fond */}
            <div className="absolute inset-0 bg-[hsl(25,45%,30%)] rounded-sm shadow-sm"></div>
            {/* Coin replié */}
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-[hsl(25,30%,85%)]" 
                 style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}></div>
            {/* Lignes de texte stylisées */}
            <div className="absolute top-3 left-1.5 right-2.5 space-y-1">
              <div className="h-0.5 bg-[hsl(30,30%,70%)] rounded-full"></div>
              <div className="h-0.5 bg-[hsl(30,30%,70%)] rounded-full w-3/4"></div>
            </div>
            {/* Check de validation */}
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-[hsl(25,50%,50%)] rounded-full flex items-center justify-center">
              <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
            </div>
          </div>
          <span className="font-bold text-xl text-[hsl(25,40%,20%)]">
            démarcheenligne.fr
          </span>
        </a>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Nos services
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Tarifs
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};
