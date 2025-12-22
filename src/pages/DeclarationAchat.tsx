import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, FileText, FileCheck, CreditCard, Upload, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface DocumentItem {
  title: string;
  description?: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const requiredDocuments: DocumentItem[] = [
  {
    title: "Carte grise du véhicule",
    description: "Prenez les deux côtés en photo",
    Icon: FileText,
  },
  {
    title: "Certificat de vente",
    description: "Le document que vous avez rempli avec le vendeur lors de l'achat du véhicule",
    Icon: FileCheck,
  },
  {
    title: "Kbis de moins de 6 mois",
    description: "Extrait Kbis de votre entreprise datant de moins de 6 mois",
    Icon: FileText,
  },
  {
    title: "Carte d'identité (recto et verso)",
    description: "Ce document est utilisé uniquement pour la réalisation de votre démarche administrative.",
    Icon: CreditCard,
  },
];

const DeclarationAchat = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
    // Reset input to allow re-uploading same file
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
                Déclaration d'achat
              </h1>
              <p className="text-muted-foreground mb-2">
                Nous intervenons en tant qu'intermédiaire pour réaliser votre déclaration d'achat.
              </p>
              <p className="text-muted-foreground mb-2">
                Vous trouverez ci-dessous la liste des documents à nous envoyer.
              </p>
              <p className="text-muted-foreground mb-2">
                Dès réception de vos documents, nous transmettons votre demande à un professionnel habilité.
              </p>
              <p className="text-primary font-medium">
                Vous recevez votre déclaration d'achat le jour même par email.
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

            {/* Optional document section */}
            <div className="mb-8">
              <div className="flex items-start gap-3 p-4 bg-muted/50 border border-border rounded-xl">
                <div className="w-8 h-8 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">
                    L'ancienne déclaration d'achat
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Si vous avez acheté le véhicule à un professionnel, nous avons besoin de l'ancienne déclaration d'achat.
                  </p>
                </div>
              </div>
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
                onClick={() => navigate('/services/carte-grise/declaration-achat/confirmation')}
              >
                Envoyer mes documents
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

export default DeclarationAchat;