import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FAQSection } from "@/components/FAQSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <FAQSection />
      </main>
      <footer className="py-6 bg-secondary">
        <div className="container">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="text-xs text-muted-foreground text-center space-y-1">
              <p>Certaines démarches nécessitent une connexion via FranceConnect.</p>
              <p>Pour des raisons de sécurité, nous ne demandons jamais vos identifiants personnels.</p>
              <p>Le client effectue lui-même la connexion FranceConnect lorsque cela est nécessaire.</p>
              <p>Nous l'accompagnons ensuite pour la suite de la démarche.</p>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Les démarches de carte grise sont réalisées par des professionnels habilités par le Ministère de l'Intérieur (SIV).
            </p>
            <p className="text-xs text-muted-foreground text-center mt-2">
              demarcheenligne.fr est un service privé d'assistance administrative qui collecte vos documents et les transmet à un professionnel habilité afin de réaliser la démarche demandée.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
