import { useState } from "react";
import { Header } from "@/components/Header";
import { UserCheck, Copy, Globe, FileText, MapPin, Warehouse, ClipboardList, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const procedures = [
  {
    Icon: UserCheck,
    title: "Changement de titulaire",
    description: "Vous venez d'acheter un véhicule et vous souhaitez l'immatriculer à votre nom.",
    link: "/services/carte-grise/changement-titulaire",
  },
  {
    Icon: Copy,
    title: "Vous avez perdu votre carte grise",
    description: "Vous avez perdu votre carte grise et vous souhaitez en demander une nouvelle.",
    link: "/services/carte-grise/duplicata",
  },
  {
    Icon: Globe,
    title: "Immatriculation provisoire (WW) pour véhicule étranger",
    description: "Vous avez acheté un véhicule à l'étranger et vous souhaitez obtenir une immatriculation provisoire WW, valable 4 mois.",
    link: "/services/carte-grise/immatriculation-ww",
  },
  {
    Icon: FileText,
    title: "Enregistrer une vente",
    description: "Vous venez de vendre votre véhicule et vous souhaitez enregistrer la vente au nom du nouveau propriétaire.",
    link: "/services/carte-grise/enregistrer-vente",
  },
  {
    Icon: MapPin,
    title: "Changement d'adresse",
    description: "Vous êtes propriétaire d'un véhicule et vous avez changé d'adresse ? Vous souhaitez modifier l'adresse inscrite sur la carte grise.",
    link: "/services/carte-grise/changement-adresse",
  },
];

const proProcedures = [
  {
    Icon: Warehouse,
    title: "W garage",
    description: "Vous êtes professionnel de l'automobile et souhaitez obtenir ou renouveler un W garage.",
    link: "/services/carte-grise/w-garage",
  },
  {
    Icon: ClipboardList,
    title: "Déclaration d'achat",
    description: "Vous êtes professionnel de l'automobile et souhaitez déclarer l'achat d'un véhicule.",
    link: "/services/carte-grise/declaration-achat",
    badge: "Traitement rapide",
  },
];

const CarteGrise = () => {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [expandedProCards, setExpandedProCards] = useState<Set<number>>(new Set());

  const toggleCard = (index: number) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const toggleProCard = (index: number) => {
    setExpandedProCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero section */}
        <section className="py-12 md:py-20 bg-card">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Carte grise
              </h1>
              <p className="text-primary/80 text-lg">
                Voici les démarches pour lesquelles nous pouvons vous accompagner
              </p>
            </div>
          </div>
        </section>

        {/* Procedures section */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
                {procedures.map((procedure, index) => (
                  <div
                    key={procedure.link}
                    className="group bg-card border-2 border-border rounded-2xl p-6 text-left hover:border-primary hover:shadow-lg transition-all duration-300 animate-fade-up cursor-pointer flex flex-col"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={(e) => {
                      console.log("[CarteGrise] click procedure", { index, title: procedure.title, target: (e.target as HTMLElement)?.tagName });
                      toggleCard(index);
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                        <procedure.Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                            {procedure.title}
                          </h3>
                          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${expandedCards.has(index) ? 'rotate-180' : ''}`} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {procedure.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Expanded content */}
                    <div className={`overflow-hidden transition-all duration-300 ${expandedCards.has(index) ? 'max-h-[500px] mt-4 pt-4 border-t border-border' : 'max-h-0'}`}>
                      <div className="space-y-3 text-sm">
                        {procedure.title === "Enregistrer une vente" ? (
                          <>
                            <p className="font-semibold text-primary">Coût du service : 29,99 €</p>
                            <p className="text-foreground">Si vous venez de vendre votre véhicule, il est important d'enregistrer la vente.</p>
                            <p className="text-foreground">Si cette démarche n'est pas faite, le véhicule peut rester à votre nom et vous risquez de recevoir les amendes à la place du nouveau propriétaire.</p>
                            <p className="font-medium text-foreground">Nous pouvons vous aider :</p>
                            <p className="text-foreground">Vous nous envoyez vos documents et nous les transmettons à un professionnel habilité afin que la vente soit bien enregistrée et que le véhicule soit rattaché au nouveau propriétaire.</p>
                          </>
                        ) : procedure.title === "Vous avez perdu votre carte grise" ? (
                          <>
                            <p className="font-semibold text-primary">Coût du service : 49,99 €</p>
                            <p className="text-foreground">Si vous avez perdu votre carte grise</p>
                            <p className="text-foreground">Nous pouvons réaliser la demande auprès de la préfecture afin que vous receviez une nouvelle carte grise directement à votre domicile.</p>
                            <p className="text-foreground">👉 Vous n'aurez pas à repayer le prix de votre carte grise, seuls les frais de démarche s'appliquent.</p>
                            <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                              <p className="font-semibold text-foreground">⚠️ Information importante</p>
                              <p className="text-foreground text-sm mt-1">Ce service concerne uniquement la perte de carte grise.</p>
                              <p className="text-foreground text-sm mt-1">👉 En cas de vol de carte grise, la démarche n'est pas proposée sur notre site et doit être réalisée directement auprès des services officiels.</p>
                            </div>
                          </>
                        ) : procedure.title === "Immatriculation provisoire (WW) pour véhicule étranger" ? (
                          <>
                            <p className="font-semibold text-primary">Coût du service : 79,99 €</p>
                            <p className="text-foreground">Vous avez acheté un véhicule à l'étranger et vous souhaitez circuler légalement en France en attendant la carte grise définitive.</p>
                            <p className="text-foreground">Nous pouvons vous aider à obtenir une immatriculation provisoire WW, valable jusqu'à 4 mois.</p>
                            <p className="text-foreground">👉 Cette immatriculation vous permet de rouler légalement pendant que la démarche définitive est en cours.</p>
                          </>
                        ) : procedure.title === "Changement d'adresse" ? (
                          <>
                            <p className="font-semibold text-primary">Coût : 24,99 €</p>
                            <p className="text-foreground font-medium">Vous avez déménagé ?</p>
                            <p className="text-foreground">Il faut changer l'adresse sur votre carte grise.</p>
                            <p className="text-foreground">Le changement d'adresse est obligatoire après un déménagement.</p>
                            <p className="text-foreground">Sans cette démarche, vous risquez de ne pas recevoir vos courriers officiels (amendes, documents administratifs).</p>
                            <p className="text-foreground">Nous vous aidons à changer l'adresse sur votre carte grise.</p>
                            <p className="text-foreground">Nous transmettons votre dossier à un professionnel habilité afin que votre nouvelle adresse soit enregistrée correctement.</p>
                          </>
                        ) : (
                          <>
                            <p className="font-semibold text-primary">Coût du service : 29,90 €</p>
                            <p className="text-muted-foreground text-xs">(hors taxes et redevances liées à la carte grise, fixées par l'État)</p>
                            <p className="text-foreground">Nous nous occupons de toutes les démarches administratives pour vous.</p>
                            <p className="text-foreground">Vous recevez un document provisoire vous permettant de circuler sous 24 heures.</p>
                            <p className="text-foreground">La carte grise définitive est ensuite envoyée à votre domicile sous 5 à 7 jours.</p>
                          </>
                        )}
                        <Link
                          to={procedure.link}
                          className="inline-block mt-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Commencer la démarche
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pro section */}
        <section className="py-12 md:py-16 bg-secondary">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-xl md:text-2xl font-bold text-foreground text-center mb-8">
                Pour les professionnels de l'automobile
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
                {proProcedures.map((procedure, index) => (
                  <div
                    key={index}
                    className="group bg-background border-2 border-border rounded-2xl p-6 text-left hover:border-primary hover:shadow-lg transition-all duration-300 animate-fade-up cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => toggleProCard(index)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                        <procedure.Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                              {procedure.title}
                            </h3>
                            {procedure.badge && (
                              <span className="bg-accent text-accent-foreground text-xs font-medium px-2 py-0.5 rounded-full">
                                {procedure.badge}
                              </span>
                            )}
                          </div>
                          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 ${expandedProCards.has(index) ? 'rotate-180' : ''}`} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {procedure.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Expanded content */}
                    <div className={`overflow-hidden transition-all duration-300 ${expandedProCards.has(index) ? 'max-h-[500px] mt-4 pt-4 border-t border-border' : 'max-h-0'}`}>
                      <div className="space-y-3 text-sm">
                        {procedure.title === "Déclaration d'achat" ? (
                          <>
                            <p className="font-semibold text-primary">Coût de la démarche : 14,99 €</p>
                            <div className="mt-3">
                              <p className="font-medium text-foreground mb-2">Notre rôle pour cette démarche</p>
                              <p className="text-foreground mb-2">Nous agissons comme intermédiaire :</p>
                              <ul className="list-disc list-inside text-foreground space-y-1 ml-2">
                                <li>Vous nous transmettez vos documents.</li>
                                <li>Nous transmettons votre demande à un professionnel habilité.</li>
                                <li>Une fois la démarche effectuée, nous vous envoyons votre déclaration d'achat par email.</li>
                              </ul>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="font-semibold text-primary">Coût du service : 29,90 €</p>
                            <p className="text-muted-foreground text-xs">(hors taxes et redevances liées à la carte grise, fixées par l'État)</p>
                            <p className="text-foreground">Nous nous occupons de toutes les démarches administratives pour vous.</p>
                            <p className="text-foreground">Vous recevez un document provisoire vous permettant de circuler sous 24 heures.</p>
                            <p className="text-foreground">La carte grise définitive est ensuite envoyée à votre domicile sous 5 à 7 jours.</p>
                          </>
                        )}
                        <Link
                          to={procedure.link}
                          className="inline-block mt-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Commencer la démarche
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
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

export default CarteGrise;
