import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const ChangementAdresseConfirmation = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [acceptCollect, setAcceptCollect] = useState(false);
  const [acceptPayment, setAcceptPayment] = useState(false);

  const isFormValid = phone.trim() !== "" && email.trim() !== "" && acceptCollect && acceptPayment;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8 md:py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            {/* Back button */}
            <Link
              to="/services/carte-grise/changement-adresse"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour</span>
            </Link>

            {/* Success message */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Documents reçus
              </h1>
              <p className="text-muted-foreground mb-4">
                Nous avons bien reçu vos documents. Merci de compléter vos coordonnées pour finaliser votre demande.
              </p>
              <div className="text-left bg-card border border-border rounded-xl p-4">
                <p className="font-semibold text-foreground mb-2">Frais d'accompagnement</p>
                <p className="text-sm text-foreground mb-2">
                  Ces frais correspondent à notre service d'assistance administrative : vérification des documents et transmission du dossier à un professionnel habilité.
                </p>
                <p className="text-sm text-muted-foreground">
                  👉 Le changement d'adresse est gratuit (aucune taxe d'État à payer), seuls les frais d'accompagnement s'appliquent.
                </p>
              </div>
            </div>

            {/* Contact info */}
            <div className="mb-6 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">
                Vos coordonnées
              </h2>
              <p className="text-sm text-muted-foreground">
                Nous avons besoin de vos coordonnées pour vous contacter rapidement en cas de document manquant ou d'information complémentaire nécessaire au traitement de votre dossier.
              </p>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Numéro de téléphone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06 12 34 56 78"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Adresse email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Vous recevrez par email la confirmation de votre demande ainsi que le suivi de votre dossier.
                </p>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="accept-collect"
                  checked={acceptCollect}
                  onCheckedChange={(checked) => setAcceptCollect(checked === true)}
                  className="mt-1"
                />
                <label htmlFor="accept-collect" className="text-sm text-foreground cursor-pointer">
                  J'autorise demarcheenligne.fr à collecter mes documents et à les transmettre à un professionnel habilité pour réaliser ma démarche de changement d'adresse.
                </label>
              </div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="accept-payment"
                  checked={acceptPayment}
                  onCheckedChange={(checked) => setAcceptPayment(checked === true)}
                  className="mt-1"
                />
                <label htmlFor="accept-payment" className="text-sm text-foreground cursor-pointer">
                  Je comprends que le paiement de 24,99 € correspond aux frais d'accompagnement pour le traitement de ma demande.
                </label>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Button 
                className="w-full py-6 text-lg"
                disabled={!isFormValid}
                onClick={() => navigate('/services/carte-grise/changement-adresse/paiement')}
              >
                Continuer vers le paiement
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Coût du service : 24,99 €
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

export default ChangementAdresseConfirmation;