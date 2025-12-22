import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, FileText, CreditCard, Upload, X, FileCheck, Car, Globe, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface DocumentItem {
  title: string;
  description?: string;
  Icon: React.ComponentType<{ className?: string }>;
  optional?: boolean;
}

const requiredDocuments: DocumentItem[] = [
  {
    title: "Pièce d'identité du nouveau propriétaire (ou passeport)",
    Icon: CreditCard,
  },
  {
    title: "Permis de conduire (recto/verso)",
    Icon: CreditCard,
  },
  {
    title: "Justificatif de domicile (moins de 6 mois)",
    description: "Vous pouvez nous envoyer une Facture EDF, eau, gaz, téléphone ou avis d'imposition.",
    Icon: FileText,
  },
  {
    title: "Document d'achat du véhicule",
    description: "Facture d'achat ou certificat de vente (document remis lors de l'achat à l'étranger).",
    Icon: FileText,
  },
  {
    title: "Ancienne immatriculation étrangère",
    description: "Carte grise étrangère ou document officiel du véhicule.",
    Icon: Globe,
  },
  {
    title: "Attestation d'assurance du véhicule",
    description: "Assurance en cours de validité pour le véhicule.",
    Icon: ShieldCheck,
  },
];

const optionalDocument: DocumentItem = {
  title: "Certificat de conformité (COC)",
  description: "Document du constructeur attestant que le véhicule est conforme (si disponible).",
  Icon: Car,
  optional: true,
};

const ImmatriculationWW = () => {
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
                Immatriculation provisoire (WW)
              </h1>
              <p className="text-muted-foreground mb-4">
                Voici la liste des documents à nous envoyer pour lancer votre démarche.
              </p>
              <p className="text-muted-foreground mb-4">
                Selon votre situation ou l'origine du véhicule, des documents complémentaires peuvent être nécessaires.
              </p>
              <p className="text-muted-foreground mb-4">
                Dans ce cas, nous vous contacterons uniquement si un document manque ou doit être complété.
              </p>
              <p className="text-muted-foreground">
                Après réception de vos documents, nous transmettons votre demande afin qu'elle soit traitée dans les meilleurs délais.
              </p>
            </div>

            {/* Section title */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                Éléments nécessaires pour lancer votre démarche
              </h2>
            </div>

            {/* Document list */}
            <div className="space-y-3 mb-6">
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

            {/* Optional document */}
            <div className="mb-8">
              <p className="text-sm text-muted-foreground mb-3">
                Si vous avez ce document, ça pourrait nous servir mais ce n'est pas obligatoire :
              </p>
              <div className="flex items-start gap-3 p-4 bg-muted/50 border border-border rounded-xl">
                <div className="w-8 h-8 shrink-0 rounded-full bg-muted flex items-center justify-center">
                  <optionalDocument.Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">
                    {optionalDocument.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {optionalDocument.description}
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
                onClick={() => navigate('/services/carte-grise/immatriculation-ww/confirmation')}
              >
                Envoyer mes documents
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Prix : 79,99 €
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

export default ImmatriculationWW;
