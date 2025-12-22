import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const ImmatriculationWWConfirmation = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [authorizeCollection, setAuthorizeCollection] = useState(false);
  const [understandPayment, setUnderstandPayment] = useState(false);

  const handleContinue = () => {
    navigate('/services/carte-grise/immatriculation-ww/paiement', { 
      state: { phoneNumber, email } 
    });
  };

  const canContinue = phoneNumber.trim() !== "" && email.trim() !== "" && authorizeCollection && understandPayment;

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
                Paiement des frais d'accompagnement - 79.99€
              </h1>
              <p className="text-muted-foreground">
                Vos documents ont bien été enregistrés pour votre demande d'immatriculation provisoire WW.
              </p>
            </div>

            {/* Service info */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mb-6">
              <p className="text-sm text-foreground mb-3">
                Ces frais correspondent à notre service d'assistance administrative :
              </p>
              <p className="text-sm text-foreground">
                vérification de vos documents et transmission de votre dossier à un professionnel habilité pour l'obtention de votre immatriculation provisoire WW.
              </p>
            </div>

            {/* Payment steps */}
            <div className="p-4 bg-card border border-border rounded-xl mb-6">
              <p className="text-foreground font-medium mb-4">
                👉 Le paiement s'effectue en deux étapes :
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg">📄</span>
                  <div>
                    <h3 className="font-semibold text-foreground">Les frais d'accompagnement</h3>
                    <p className="text-sm text-muted-foreground">
                      Ils sont réglés directement à demarcheenligne.fr.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-lg">📞</span>
                  <div>
                    <h3 className="font-semibold text-foreground">Les frais officiels WW</h3>
                    <p className="text-sm text-muted-foreground">
                      Après vérification de votre dossier, le professionnel habilité vous recontactera pour vous transmettre le lien de paiement correspondant aux taxes de l'immatriculation provisoire WW, fixées par l'administration.
                    </p>
                  </div>
              </div>
            </div>
            
            {/* Official fees info - prominent */}
            <div className="mt-4 p-4 bg-secondary rounded-xl border-2 border-primary/30">
              <p className="text-foreground font-semibold text-center">
                Dans la grande majorité des cas, les frais officiels pour une immatriculation provisoire WW sont autour de <span className="text-primary">11 € à 15 €</span>.
              </p>
              <p className="text-sm text-muted-foreground text-center mt-2">
                Si un montant différent s'applique, vous en serez informé avant tout paiement.
              </p>
            </div>
          </div>

            {/* Phone and Email section */}
            <div className="space-y-4 p-5 bg-card border border-border rounded-xl mb-6">
              <p className="text-sm text-foreground leading-relaxed">
                Mettez votre numéro de téléphone afin qu'un professionnel habilité puisse vous recontacter et vous transmettre le lien de paiement pour les taxes officielles liées à l'immatriculation provisoire WW.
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

            {/* Checkboxes */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <Checkbox 
                  id="authorize" 
                  checked={authorizeCollection}
                  onCheckedChange={(checked) => setAuthorizeCollection(checked === true)}
                  className="mt-1"
                />
                <Label htmlFor="authorize" className="text-sm text-foreground leading-relaxed cursor-pointer">
                  J'autorise demarcheenligne.fr à collecter et transmettre mes documents à un professionnel habilité afin de réaliser la démarche demandée.
                </Label>
              </div>
              
              <div className="flex items-start gap-3">
                <Checkbox 
                  id="understand" 
                  checked={understandPayment}
                  onCheckedChange={(checked) => setUnderstandPayment(checked === true)}
                  className="mt-1"
                />
                <Label htmlFor="understand" className="text-sm text-foreground leading-relaxed cursor-pointer">
                  J'ai compris que le paiement concerne uniquement les frais d'accompagnement et qu'un second paiement sera demandé pour l'immatriculation provisoire WW.
                </Label>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Button 
                className="w-full py-6 text-lg"
                onClick={handleContinue}
                disabled={!canContinue}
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
            Les démarches de carte grise sont réalisées par des professionnels habilités par le Ministère de l'Intérieur (SIV).
          </p>
          <p className="text-xs text-muted-foreground text-center max-w-2xl mx-auto mt-2">
            demarcheenligne.fr est un service privé d'assistance administrative qui collecte vos documents et les transmet à un professionnel habilité afin de réaliser la démarche demandée.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ImmatriculationWWConfirmation;