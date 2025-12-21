import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, FileText, FileCheck, CreditCard, Upload, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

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
  const [createAccount, setCreateAccount] = useState(false);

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
              
              {/* Mandate notice */}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl mt-4">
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
            </div>

            {/* Create account checkbox */}
            <div className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl mb-6">
              <Checkbox 
                id="createAccount" 
                checked={createAccount}
                onCheckedChange={(checked) => setCreateAccount(checked === true)}
                className="mt-0.5"
              />
              <label htmlFor="createAccount" className="text-sm cursor-pointer">
                <span className="font-medium text-foreground">Si vous cochez cette case, un compte professionnel sera créé automatiquement.</span>
                <p className="text-muted-foreground mt-1">
                  Cela vous permettra, pour vos prochaines déclarations d'achat, de ne plus renvoyer votre Kbis et votre pièce d'identité.
                </p>
                <p className="text-muted-foreground mt-1">
                  Il vous suffira alors de nous envoyer la carte grise et le certificat de vente.
                </p>
              </label>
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
                onClick={() => navigate('/services/carte-grise/declaration-achat/paiement')}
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
            Les démarches sont réalisées sur la plateforme officielle de l'ANTS. Notre service consiste à vous assister et à réaliser la démarche pour vous.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DeclarationAchat;