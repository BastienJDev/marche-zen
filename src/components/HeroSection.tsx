import { CheckCircle, Sparkles, Users, Heart, ShieldCheck, Shield } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-up">
            <Shield className="w-4 h-4" />
            Service sécurisé
          </div>

          {/* Main heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
            Bienvenue sur{" "}
            <span className="text-gradient">démarcheenligne.fr</span>
          </h1>

          {/* Subheading */}
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
            Gagnez du temps sur vos démarches ANTS
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '300ms' }}>
            Nous prenons en charge vos démarches administratives en ligne et les réalisons pour vous. Notre objectif est de vous simplifier les procédures, de vous faire éviter les erreurs et de vous faire gagner du temps.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 animate-fade-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Fiabilité</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>Facilité</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-5 h-5 text-primary" />
              <span>Accessible à tous</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-5 h-5 text-primary" />
              <span>Tranquillité</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>Confiance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
