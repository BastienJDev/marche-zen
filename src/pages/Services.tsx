import { Header } from "@/components/Header";
import { Car, CreditCard, BookOpen, IdCard } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    Icon: Car,
    title: "Une carte grise",
    link: "/services/carte-grise",
  },
  {
    Icon: CreditCard,
    title: "Un permis",
    link: "/services/permis",
  },
  {
    Icon: BookOpen,
    title: "Un passeport",
    link: "/services/passeport",
  },
  {
    Icon: IdCard,
    title: "Une carte d'identité",
    link: "/services/carte-identite",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero section */}
        <section className="py-12 md:py-20 bg-card">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                On démarre ensemble
              </h1>
              <p className="text-primary/80 text-lg">
                Suivez le guide, on s'occupe de vous à chaque étape
              </p>
            </div>
          </div>
        </section>

        {/* Categories section */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
                Votre démarche concerne
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {categories.map((category, index) => (
                  <Link
                    key={index}
                    to={category.link}
                    className="group bg-card border-2 border-border rounded-2xl p-6 md:p-8 text-center hover:border-primary hover:shadow-lg transition-all duration-300 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <category.Icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                    </div>
                    <h3 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                  </Link>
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

export default Services;
