import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, FileText, CreditCard, Upload, X, FileCheck, Car } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface DocumentItem {
  title: string;
  description?: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const requiredDocuments: DocumentItem[] = [
  {
    title: "Votre pièce d'identité",
    Icon: CreditCard,
  },
  {
    title: "Un justificatif de domicile (moins de 6 mois)",
    description: "Ce document nous permet de confirmer votre adresse. Vous pouvez nous envoyer une facture d'électricité (EDF), de gaz, d'eau, de téléphone, ou un avis d'imposition.",
    Icon: FileText,
  },
  {
    title: "L'attestation d'assurance du véhicule concerné",
    Icon: FileText,
  },
  {
    title: "Une photo du véhicule montrant la plaque d'immatriculation",
    Icon: Car,
  },
];

const FicheIdentification = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
    event.target.value = '';
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const hasFiles = uploadedFiles.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8 md:py-12">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            {/* Back button */}
            <Link
              to="/services/carte-grise"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour</span>
            </Link>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Fiche d'identification du véhicule
              </h1>
              <p className="text-muted-foreground mb-4">
                Vous avez perdu la carte grise de votre véhicule et vous avez besoin d'un document officiel pour pouvoir passer le contrôle technique.
              </p>
              <p className="text-muted-foreground mb-4">
                Nous pouvons vous aider à obtenir une fiche d'identification du véhicule.
              </p>
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-4">
                <p className="text-foreground mb-2">
                  👉 Ce document ne remplace pas la carte grise,
                </p>
                <p className="text-foreground">
                  👉 mais il vous permet de présenter le véhicule au contrôle technique en attendant de recevoir une nouvelle carte grise.
                </p>
              </div>
              <p className="text-primary font-medium">
                Veuillez préparer les documents suivants :
              </p>
            </div>

            {/* Notre rôle */}
            <div className="mb-8 p-4 bg-card border border-border rounded-xl">
              <h2 className="text-lg font-semibold text-foreground mb-3">
                Notre rôle pour cette démarche
              </h2>
              <p className="text-muted-foreground mb-2">
                Vous nous transmettez les documents demandés.
              </p>
              <p className="text-muted-foreground">
                Nous transmettons votre demande afin que la fiche d'identification soit établie, puis nous vous l'envoyons par email.
              </p>
            </div>

            {/* Section title */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                Éléments nécessaires pour lancer votre démarche
              </h2>
            </div>

            {/* Document list */}
            <div className="space-y-3 mb-8">
              {requiredDocuments.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-8 h-8 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                    <doc.Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">
                      {doc.title}
                    </h3>
                    {doc.description && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {doc.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Upload zone */}
            <div className="mb-6">
              <label className="block">
                <div className="border-2 border-dashed border-primary/30 rounded-2xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                  <Upload className="w-10 h-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground mb-1">Fournir les éléments</p>
                  <p className="text-sm text-muted-foreground">
                    Cliquez pour sélectionner vos fichiers ou glissez-les ici
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*,.pdf"
                    multiple
                    onChange={handleFileUpload}
                  />
                </div>
              </label>
            </div>

            {/* Uploaded files list */}
            {hasFiles && (
              <div className="mb-6 space-y-2">
                <p className="text-sm font-medium text-foreground mb-3">
                  {uploadedFiles.length} fichier{uploadedFiles.length > 1 ? 's' : ''} ajouté{uploadedFiles.length > 1 ? 's' : ''}
                </p>
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-primary/10 border border-primary/20 rounded-lg p-3"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCheck className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-sm text-foreground truncate">{file.name}</span>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="p-1 hover:bg-primary/20 rounded shrink-0"
                    >
                      <X className="w-4 h-4 text-primary" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Security notice */}
            <div className="p-4 bg-muted/50 rounded-xl mb-8">
              <p className="text-xs text-muted-foreground text-center">
                Vos documents sont utilisés uniquement pour réaliser votre démarche.
                Ils sont traités de manière sécurisée et ne sont pas conservés au-delà du temps nécessaire.
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <Button 
                className="w-full py-6 text-lg"
                disabled={!hasFiles}
                onClick={() => navigate('/services/carte-grise/fiche-identification/confirmation')}
              >
                Envoyer mes documents
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Prix : 99,99 €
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

export default FicheIdentification;
