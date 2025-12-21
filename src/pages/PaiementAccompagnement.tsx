import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Shield, Phone, FileText } from "lucide-react";

const PaiementAccompagnement = () => {
  const [accepted, setAccepted] = useState(false);
  const [authorizeData, setAuthorizeData] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [wantsEmailLink, setWantsEmailLink] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <CreditCard className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">
              Paiement des frais d'accompagnement – 30 €
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-foreground/80 leading-relaxed">
                Ces frais correspondent à notre service d'assistance administrative : 
                préparation de votre dossier, vérification des documents et accompagnement 
                jusqu'à la finalisation de votre démarche.
              </p>
            </div>

            <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
              <p className="text-sm text-foreground/80 leading-relaxed">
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
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                👉 Le paiement s'effectue en deux étapes :
              </h3>
              
              <div className="space-y-3 pl-4">
                <div className="flex items-start gap-3 p-3 bg-background border rounded-lg">
                  <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/80">
                    Les frais d'accompagnement sont réglés à <strong>demarcheenligne.fr</strong>
                  </p>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-background border rounded-lg">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-foreground/80">
                    Après vérification de votre dossier, le professionnel habilité vous 
                    recontactera par téléphone et vous transmettra le lien de paiement 
                    pour régler les frais liés à la carte grise.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                👉 Les frais liés à la carte grise (taxes officielles) sont réglés 
                séparément et correspondent aux montants fixés par l'administration.
              </p>
            </div>

            <div className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
              <Checkbox 
                id="authorize" 
                checked={authorizeData}
                onCheckedChange={(checked) => setAuthorizeData(checked === true)}
              />
              <label 
                htmlFor="authorize" 
                className="text-sm leading-relaxed cursor-pointer"
              >
                J'autorise demarcheenligne.fr à collecter et transmettre mes documents à un professionnel habilité afin de réaliser la démarche demandée.
              </label>
            </div>

            <div className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
              <Checkbox 
                id="accept" 
                checked={accepted}
                onCheckedChange={(checked) => setAccepted(checked === true)}
              />
              <label 
                htmlFor="accept" 
                className="text-sm leading-relaxed cursor-pointer"
              >
                J'ai compris que le paiement concerne uniquement les frais d'accompagnement et qu'un second paiement sera demandé pour la carte grise.
              </label>
            </div>

            <div className="pt-4">
              <Button className="w-full" size="lg" disabled={!accepted || !authorizeData}>
                Procéder au paiement – 30 €
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Paiement sécurisé</span>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default PaiementAccompagnement;
