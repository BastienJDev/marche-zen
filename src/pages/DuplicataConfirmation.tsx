import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DuplicataConfirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Documents bien reçus
          </h1>
          <p className="text-muted-foreground mb-4">
            Merci d'avoir transmis vos documents. Nous allons maintenant vérifier votre dossier.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 mb-8">
          <h2 className="font-semibold text-foreground mb-4">Prochaine étape</h2>
          <p className="text-muted-foreground mb-4">
            Pour finaliser votre demande de duplicata de carte grise, veuillez procéder au paiement des frais d'accompagnement.
          </p>
          <p className="text-muted-foreground">
            Une fois le paiement effectué, nous lancerons immédiatement la démarche auprès de la préfecture.
          </p>
        </div>

        <Button 
          className="w-full py-6 text-lg"
          onClick={() => navigate('/services/carte-grise/duplicata/paiement')}
        >
          Continuer vers le paiement
        </Button>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Coût du service : 49,99 €
        </p>
      </main>

      <footer className="py-6 bg-secondary">
        <div className="container">
          <p className="text-xs text-muted-foreground text-center max-w-2xl mx-auto">
            Les démarches sont réalisées sur la plateforme officielle de l'ANTS. Notre service consiste à vous assister et à réaliser la démarche pour vous.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DuplicataConfirmation;
