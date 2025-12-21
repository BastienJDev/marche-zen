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
              Les démarches sont réalisées sur la plateforme officielle de l'ANTS. Notre service consiste à vous assister et à réaliser la démarche pour vous.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
