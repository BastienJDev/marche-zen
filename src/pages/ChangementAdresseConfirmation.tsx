import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, CheckCircle, FileText } from "lucide-react";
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
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Documents reçus
              </h1>
              <p className="text-muted-foreground">
                Vos documents ont bien été enregistrés pour votre demande de changement d'adresse.
              </p>
            </div>

            {/* Frais d'accompagnement card */}
            <div className="bg-card border border-border rounded-xl p-5 mb-4">
              <p className="text-foreground mb-2">
                Ces frais correspondent à notre service d'assistance administrative :
              </p>
              <p className="text-foreground">
                vérification de vos documents et transmission de votre dossier à un professionnel habilité pour l'enregistrement de votre nouvelle adresse.
              </p>
            </div>

            {/* Info gratuit card */}
            <div className="bg-card border border-border rounded-xl p-5 mb-8">
              <p className="font-medium text-foreground mb-4">
                👉 Le changement d'adresse est gratuit :
              </p>
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Les frais d'accompagnement</p>
                  <p className="text-sm text-muted-foreground">
                    Ils sont réglés directement à demarcheenligne.fr.
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Aucune taxe d'État n'est à payer pour cette démarche.
              </p>
            </div>

            {/* Contact info */}
            <div className="bg-card border border-border rounded-xl p-5 mb-8">
              <p className="text-foreground mb-4">
                Mettez votre numéro de téléphone afin qu'un professionnel habilité puisse vous recontacter en cas de document manquant.
              </p>
              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Numéro de téléphone <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06 12 34 56 78"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
              </div>
              <p className="text-foreground mb-4">
                Nous avons besoin de votre adresse mail pour vous envoyer la confirmation de votre changement d'adresse.
              </p>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Adresse email <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                />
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

export default ChangementAdresseConfirmation;