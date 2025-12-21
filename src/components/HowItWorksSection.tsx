import { StepCard } from "./StepCard";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const HowItWorksSection = () => {
  const steps = [
    {
      title: "Vous choisissez la démarche dont vous avez besoin",
      description: "Sélectionnez parmi nos services celui qui correspond à votre situation.",
    },
    {
      title: "Vous consultez la liste des éléments à nous envoyer",
      description: "Une fois la démarche choisie, vous trouverez la liste des éléments à nous envoyer pour votre démarche.",
    },
    {
      title: "Nous faisons la démarche pour vous",
      description: "Nous réalisons la démarche en ligne pour vous et vous tenons informé de l'avancée.",
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-10 animate-fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Comment ça marche ?
            </h2>
            <p className="text-muted-foreground">
              En 3 étapes simples, votre démarche est réalisée
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-4 mb-10">
            {steps.map((step, index) => (
              <StepCard
                key={index}
                stepNumber={index + 1}
                title={step.title}
                description={step.description}
                delay={index * 150}
              />
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center animate-fade-up" style={{ animationDelay: '500ms' }}>
            <Button variant="default" size="xl" className="group" asChild>
              <Link to="/services">
                Démarrer ma démarche
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
