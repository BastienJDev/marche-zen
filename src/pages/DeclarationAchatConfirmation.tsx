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
  const [wantsEmailLink, setWantsEmailLink] = useState(false);

  const handleContinue = () => {
    // Navigate to payment page with account creation preference
    navigate('/services/carte-grise/declaration-achat/paiement', { 
      state: { createAccount, phoneNumber, email: wantsEmailLink ? email : undefined } 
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

            {/* Phone and Email section */}
            <div className="space-y-4 p-5 bg-card border-2 border-primary/20 rounded-xl mb-6">
              <p className="text-sm text-foreground leading-relaxed">
                Mettez votre numéro de téléphone pour qu'un professionnel puisse vous rappeler pour vous envoyer le lien de paiement pour payer les frais de votre carte grise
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
              
              <div className="flex items-center space-x-3 pt-2">
                <Checkbox 
                  id="wantsEmail" 
                  checked={wantsEmailLink}
                  onCheckedChange={(checked) => setWantsEmailLink(checked === true)}
                />
                <label 
                  htmlFor="wantsEmail" 
                  className="text-sm cursor-pointer"
                >
                  Si vous souhaitez recevoir le lien de paiement par mail, cochez cette case <span className="text-muted-foreground italic">(optionnel)</span>
                </label>
              </div>

              {wantsEmailLink && (
                <div className="space-y-2 pt-2">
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
              )}
            </div>

            {/* Mandate notice */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mb-6">
              <p className="text-sm text-foreground mb-2">
                Pour pouvoir réaliser la déclaration d'achat, un mandat est généré automatiquement.
              </p>
              <p className="text-sm text-foreground mb-2">
                Il vous sera demandé de le signer électroniquement.
              </p>
              <p className="text-sm text-primary font-medium">
                Cette signature est obligatoire et ne prend que quelques secondes.
              </p>
            </div>

            {/* Create account checkbox */}
            <div className="flex items-start gap-3 p-5 bg-card border-2 border-primary/20 rounded-xl mb-8">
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
            Les démarches sont réalisées sur la plateforme officielle de l'ANTS. Notre service consiste à vous assister et à réaliser la démarche pour vous.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DeclarationAchatConfirmation;