import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ImmatriculationWWConfirmation = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const handleContinue = () => {
    navigate('/services/carte-grise/immatriculation-ww/paiement', { 
      state: { phoneNumber, email } 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8 md:py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            {/* Back button */}
            <Link
              to="/services/carte-grise/immatriculation-ww"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour</span>
            </Link>

            {/* Success message */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Documents reçus
              </h1>
              <p className="text-muted-foreground">
                Vos documents ont bien été enregistrés pour votre demande d'immatriculation provisoire WW.
              </p>
            </div>

            {/* Next steps info */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mb-6">
              <h2 className="font-semibold text-foreground mb-2">Prochaines étapes</h2>
              <ul className="text-sm text-foreground space-y-2">
                <li>• Vérification de vos documents par notre équipe</li>
                <li>• Réalisation de la démarche sur le site officiel de l'ANTS</li>
                <li>• Réception de votre certificat d'immatriculation provisoire WW par email</li>
              </ul>
            </div>

            {/* Phone and Email section */}
            <div className="space-y-4 p-5 bg-card rounded-xl mb-6">
              <p className="text-sm text-foreground leading-relaxed">
                Mettez votre numéro de téléphone pour que l'on puisse vous recontacter si un document bloque.
              </p>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone <span className="text-destructive">*</span></Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="06 12 34 56 78"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
              </div>
              
              <p className="text-sm text-foreground leading-relaxed pt-2">
                Nous avons besoin de votre adresse mail pour vous envoyer votre immatriculation provisoire.
              </p>
              
              <div className="space-y-2">
                <Label htmlFor="email">Adresse email <span className="text-destructive">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Button 
                className="w-full py-6 text-lg"
                onClick={handleContinue}
              >
                Continuer vers le paiement
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Coût de la démarche : 79,99 €
              </p>
            </div>
          </div>
        </div>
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

export default ImmatriculationWWConfirmation;