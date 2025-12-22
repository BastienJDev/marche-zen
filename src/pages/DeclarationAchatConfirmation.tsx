import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DeclarationAchatConfirmation = () => {
  const navigate = useNavigate();
  const [createAccount, setCreateAccount] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const handleContinue = () => {
    // Navigate to payment page with account creation preference
    navigate('/services/carte-grise/declaration-achat/paiement', { 
      state: { createAccount, phoneNumber, email } 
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
              to="/services/carte-grise/declaration-achat"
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
                Vos documents ont bien été enregistrés.
              </p>
            </div>

            {/* Mandate notice */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mb-6">
              <p className="text-sm text-foreground mb-2">
                Pour pouvoir réaliser la déclaration d'achat, un mandat est généré automatiquement.
              </p>
              <p className="text-sm text-foreground mb-2">
                Il vous sera demandé de le signer électroniquement.
              </p>
              <p className="text-sm text-primary font-medium mb-4">
                Cette signature est obligatoire et ne prend que quelques secondes.
              </p>
              <div className="flex justify-center">
                <Button>
                  Signer
                </Button>
              </div>
            </div>

            {/* Create account checkbox */}
            <div className="flex items-start gap-3 p-5 bg-card border-2 border-primary/20 rounded-xl mb-6">
              <Checkbox 
                id="createAccount" 
                checked={createAccount}
                onCheckedChange={(checked) => setCreateAccount(checked === true)}
                className="mt-0.5"
              />
              <label htmlFor="createAccount" className="cursor-pointer">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-foreground">
                    Si vous cochez cette case, un compte professionnel sera créé automatiquement.
                  </span>
                  <span className="text-xs text-muted-foreground italic">(optionnel)</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Cela vous permettra, pour vos prochaines déclarations d'achat, de ne plus renvoyer votre Kbis et votre pièce d'identité.
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Il vous suffira alors de nous envoyer la carte grise et le certificat de vente.
                </p>
              </label>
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
                Nous avons besoin de votre adresse mail pour vous envoyer votre déclaration d'achat.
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
                Coût de la démarche : 14,99 €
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

export default DeclarationAchatConfirmation;