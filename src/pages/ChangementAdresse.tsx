import { useState } from "react";
import { Header } from "@/components/Header";
import { ArrowLeft, FileText, CreditCard, Upload, X, FileCheck, MapPin, Info } from "lucide-react";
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
    description: "Photo lisible recto et verso.",
    Icon: FileText,
  },
  {
    title: "Justificatif de domicile de moins de 6 mois",
    description: "Facture EDF, eau, gaz, téléphone, quittance de loyer ou avis d'imposition.",
    Icon: MapPin,
  },
  {
    title: "Pièce d'identité du titulaire",
    description: "Carte d'identité ou passeport recto et verso.",
    Icon: CreditCard,
  },
];

const ChangementAdresse = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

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
  const isFormValid = hasFiles && phone.trim() !== "" && email.trim() !== "";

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
                Changement d'adresse sur votre carte grise
              </h1>
              <p className="text-muted-foreground mb-4">
                Vous avez déménagé ? Le changement d'adresse est obligatoire après un déménagement.
              </p>
              <p className="text-muted-foreground mb-4">
                Nous transmettons votre dossier à un professionnel habilité afin que votre nouvelle adresse soit enregistrée correctement.
              </p>
            </div>

            {/* Important notice */}
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl mb-8">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground mb-2">Information importante</p>
                  <p className="text-sm text-foreground">
                    Lors d'un changement d'adresse, vous ne recevez pas une nouvelle carte grise.
                  </p>
                  <p className="text-sm text-foreground mt-1">
                    Dans la majorité des cas, l'administration vous envoie une étiquette à coller sur votre carte grise actuelle.
                  </p>
                </div>
              </div>
            </div>

            {/* Section title */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                📄 Documents nécessaires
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
                  <p className="font-semibold text-foreground mb-1">Fournir les documents</p>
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

            {/* Contact info */}
            <div className="mb-6 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">
                Vos coordonnées
              </h2>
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
              </div>
            </div>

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
                disabled={!isFormValid}
                onClick={() => navigate('/services/carte-grise/changement-adresse/confirmation')}
              >
                Continuer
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

export default ChangementAdresse;