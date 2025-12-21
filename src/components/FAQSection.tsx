import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQSection = () => {
  const faqs = [
    {
      question: "Combien ça coûte ?",
      answer: (
        <div className="space-y-4">
          <p>Le coût de nos services varie selon la démarche demandée.</p>
          
          <div>
            <p className="font-semibold">Exemple : changement de titulaire (carte grise)</p>
            <p className="text-sm italic">(changer la carte grise du véhicule à votre nom)</p>
          </div>
          
          <p>Le prix du service est de <span className="font-bold">24,99 €</span>, hors frais de carte grise.</p>
          
          <div>
            <p>Les frais de carte grise sont à régler en plus et dépendent de plusieurs éléments, comme :</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>la région,</li>
              <li>la puissance du véhicule,</li>
              <li>l'année du véhicule,</li>
              <li>le type de carburant.</li>
            </ul>
          </div>
          
          <p>Ces frais correspondent aux taxes et redevances fixées par l'État et sont perçus par l'administration.</p>
          
          <div className="mt-4 p-4 bg-background/50 rounded-lg">
            <p className="font-semibold">⚠️ Information importante</p>
            <p className="mt-2">Le montant des taxes liées à la carte grise est imposé par la réglementation en vigueur. demarcheenligne.fr n'a aucun pouvoir sur le montant de ces taxes et ne perçoit que le prix du service d'assistance administrative.</p>
            <p className="mt-2 text-sm italic">Service privé d'assistance administrative – non affilié à l'ANTS.</p>
          </div>
        </div>
      ),
    },
    {
      question: "Quels justificatifs dois-je fournir ?",
      answer: (
        <div className="space-y-4">
          <p>Les justificatifs à fournir dépendent de la démarche que vous souhaitez réaliser.</p>
          <p>Chaque démarche nécessite des éléments différents. Une fois que vous avez choisi la démarche dont vous avez besoin, la liste des éléments à fournir s'affiche automatiquement.</p>
          <p>Vous pourrez ainsi voir clairement ce qui est demandé afin que nous puissions lancer votre démarche.</p>
        </div>
      ),
    },
    {
      question: "Pourquoi le service est-il payant ?",
      answer: (
        <div className="space-y-4">
          <p>Le paiement correspond au temps passé à réaliser la démarche, à vérifier les informations et à assurer le suivi du dossier.</p>
          <p>Les démarches officielles restent accessibles gratuitement sur le site de l'ANTS.</p>
        </div>
      ),
    },
    {
      question: "Êtes-vous un site officiel de l'ANTS ?",
      answer: (
        <div className="space-y-4">
          <p>Non. demarcheenligne.fr est un service privé d'assistance administrative.</p>
          <p>Nous ne sommes pas affiliés à l'ANTS et n'agissons pas au nom de l'administration.</p>
        </div>
      ),
    },
    {
      question: "Les taxes de carte grise sont-elles incluses ?",
      answer: (
        <div className="space-y-4">
          <p>Non. Les taxes liées à la carte grise sont fixées par l'État et ne sont pas incluses dans le prix du service.</p>
          <p>Elles sont à régler en plus du tarif d'assistance administrative.</p>
        </div>
      ),
    },
    {
      question: "Quand ma démarche est-elle lancée ?",
      answer: (
        <p>La démarche est lancée dès réception des éléments demandés et du paiement du service.</p>
      ),
    },
    {
      question: "Combien de temps prend une démarche ?",
      answer: (
        <div className="space-y-4">
          <p>Les délais varient selon la démarche et le traitement par l'administration.</p>
          <p>Nous effectuons la démarche dans les meilleurs délais après réception des éléments nécessaires.</p>
        </div>
      ),
    },
    {
      question: "Suis-je informé de l'avancement de ma démarche ?",
      answer: (
        <p>Oui. Vous êtes informé de l'avancement de votre dossier jusqu'à sa finalisation.</p>
      ),
    },
    {
      question: "Puis-je faire plusieurs démarches en même temps ?",
      answer: (
        <div className="space-y-4">
          <p>Oui, il est possible de réaliser plusieurs démarches distinctes.</p>
          <p>Chaque démarche fait l'objet d'un service et d'un tarif séparé.</p>
        </div>
      ),
    },
    {
      question: "Mes informations sont-elles en sécurité ?",
      answer: (
        <p>Oui. Vos informations sont utilisées uniquement pour la réalisation de votre démarche et restent confidentielles.</p>
      ),
    },
    {
      question: "Que se passe-t-il si mon dossier est refusé ?",
      answer: (
        <div className="space-y-4">
          <p>En cas de refus lié à un élément manquant ou incorrect, nous vous informons afin de vous permettre de compléter le dossier.</p>
        </div>
      ),
    },
    {
      question: "Puis-je annuler ma démarche ?",
      answer: (
        <div className="space-y-4">
          <p>Une annulation est possible tant que la démarche n'a pas été engagée.</p>
          <p>Une fois la démarche commencée, le service ne peut être remboursé.</p>
        </div>
      ),
    },
    {
      question: "Dois-je créer un compte ANTS ?",
      answer: (
        <div className="space-y-4">
          <p>Selon la démarche, la création d'un compte ANTS peut être nécessaire.</p>
          <p>Nous vous accompagnons dans les étapes à suivre si besoin.</p>
        </div>
      ),
    },
    {
      question: "Puis-je vous contacter si j'ai une question ?",
      answer: (
        <p>Oui. Vous pouvez nous contacter pour toute question liée à votre démarche.</p>
      ),
    },
    {
      question: "Proposez-vous un accompagnement personnalisé ?",
      answer: (
        <p>Oui. Chaque démarche est traitée de manière individuelle selon votre situation.</p>
      ),
    },
    {
      question: "Est-ce obligatoire de passer par votre service ?",
      answer: (
        <div className="space-y-4">
          <p>Non. Le recours à notre service est facultatif.</p>
          <p>Les démarches peuvent être réalisées directement sur le site de l'administration.</p>
        </div>
      ),
    },
    {
      question: "Pourquoi choisir demarcheenligne.fr ?",
      answer: (
        <p>Pour gagner du temps, éviter les erreurs et bénéficier d'un accompagnement simple et clair.</p>
      ),
    },
    {
      question: "Puis-je être aidé si je ne sais pas quoi choisir ?",
      answer: (
        <p>Oui. Si vous avez un doute sur la démarche à choisir, nous pouvons vous orienter.</p>
      ),
    },
    {
      question: "Dois-je envoyer tous les éléments en une seule fois ?",
      answer: (
        <p>Oui, afin de traiter votre demande plus rapidement, il est préférable de transmettre tous les éléments demandés en une seule fois.</p>
      ),
    },
    {
      question: "Que se passe-t-il si un élément manque ?",
      answer: (
        <p>Si un élément est manquant, nous vous contactons afin de compléter votre dossier.</p>
      ),
    },
    {
      question: "Puis-je envoyer des photos de mes papiers ?",
      answer: (
        <p>Oui. Les photos sont acceptées tant qu'elles sont lisibles.</p>
      ),
    },
    {
      question: "Est-ce que vous vérifiez les informations avant d'envoyer la demande ?",
      answer: (
        <p>Oui. Les informations sont vérifiées avant le lancement de la démarche afin d'éviter les erreurs.</p>
      ),
    },
    {
      question: "Est-ce que je recevrai un justificatif de ma démarche ?",
      answer: (
        <p>Oui. Une confirmation ou un suivi vous est communiqué selon la démarche réalisée.</p>
      ),
    },
    {
      question: "Est-ce que vous traitez les démarches urgentes ?",
      answer: (
        <p>Les démarches sont traitées dans les meilleurs délais, selon l'ordre de réception et les délais administratifs.</p>
      ),
    },
    {
      question: "Puis-je refaire une démarche si je me suis trompé ?",
      answer: (
        <p>Oui. Une nouvelle démarche peut être réalisée si nécessaire.</p>
      ),
    },
    {
      question: "Est-ce que je peux faire une démarche pour quelqu'un d'autre ?",
      answer: (
        <p>Oui. Il est possible de faire une démarche pour un proche, avec son accord.</p>
      ),
    },
    {
      question: "Est-ce que votre service est adapté aux personnes âgées ?",
      answer: (
        <p>Oui. Notre service est conçu pour être simple, clair et rassurant.</p>
      ),
    },
    {
      question: "Puis-je suivre ma démarche moi-même ?",
      answer: (
        <p>Oui. Vous pouvez suivre l'avancement de votre démarche avec les informations fournies.</p>
      ),
    },
    {
      question: "Est-ce que le paiement est sécurisé ?",
      answer: (
        <p>Oui. Le paiement est effectué de manière sécurisée.</p>
      ),
    },
    {
      question: "Quand dois-je payer le service ?",
      answer: (
        <p>Le paiement est demandé avant le lancement de la démarche.</p>
      ),
    },
    {
      question: "Vais-je payer plusieurs fois ?",
      answer: (
        <p>Non. Le tarif du service est payé une seule fois par démarche.</p>
      ),
    },
    {
      question: "Est-ce que les tarifs peuvent changer ?",
      answer: (
        <p>Les tarifs sont indiqués au moment de la commande et peuvent évoluer.</p>
      ),
    },
    {
      question: "Est-ce que vous conservez mes informations après la démarche ?",
      answer: (
        <p>Les informations sont conservées uniquement le temps nécessaire au traitement de la demande.</p>
      ),
    },
    {
      question: "Puis-je demander la suppression de mes informations ?",
      answer: (
        <p>Oui. Vous pouvez demander la suppression de vos informations après la finalisation de la démarche.</p>
      ),
    },
    {
      question: "Est-ce que vous proposez un remboursement ?",
      answer: (
        <p>Un remboursement peut être envisagé si la démarche n'a pas été engagée.</p>
      ),
    },
    {
      question: "Pourquoi certaines démarches prennent plus de temps ?",
      answer: (
        <p>Les délais dépendent principalement du traitement par l'administration.</p>
      ),
    },
    {
      question: "Puis-je vous faire confiance ?",
      answer: (
        <p>Nous mettons tout en œuvre pour traiter votre démarche avec sérieux, confidentialité et transparence.</p>
      ),
    },
    {
      question: "Comment savoir si ma démarche est terminée ?",
      answer: (
        <p>Vous êtes informé une fois la démarche finalisée.</p>
      ),
    },
    {
      question: "Proposez-vous toutes les démarches ANTS ?",
      answer: (
        <p>Certaines démarches sont proposées. La liste est indiquée sur le site.</p>
      ),
    },
    {
      question: "Puis-je revenir plus tard pour une autre démarche ?",
      answer: (
        <p>Oui. Vous pouvez utiliser le service autant de fois que nécessaire.</p>
      ),
    },
    {
      question: "Est-ce que vous remplacez l'administration ?",
      answer: (
        <p>Non. Nous proposons uniquement un service d'assistance administrative privée.</p>
      ),
    },
    {
      question: "Puis-je contacter un conseiller ?",
      answer: (
        <p>Oui. Nous restons disponibles pour répondre à vos questions.</p>
      ),
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-secondary">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          {/* Help section */}
          <div className="text-center mb-10 animate-fade-up">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Besoin d'aide ?
            </h2>
            <p className="text-muted-foreground">
              Appelez-nous gratuitement du lundi au samedi, de 9h à 19h.
            </p>
          </div>

          {/* Information notice */}
          <div className="text-center mb-6 mt-24 animate-fade-up">
            <p className="text-foreground font-medium mb-4">
              Selon la nature de votre demande, les démarches administratives sont réalisées :
            </p>
            <ul className="text-muted-foreground text-left max-w-xl mx-auto mb-4 space-y-2">
              <li>• soit directement sur le site officiel de l'ANTS (Agence Nationale des Titres Sécurisés),</li>
              <li>• soit par l'intermédiaire d'un professionnel habilité par le Ministère de l'Intérieur.</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              Dans tous les cas, demarcheenligne.fr intervient en tant que service privé d'assistance administrative : nous collectons les informations et documents nécessaires, préparons votre dossier et le transmettons à l'organisme ou au professionnel compétent afin que votre démarche soit réalisée correctement.
            </p>
            <p className="text-foreground font-medium">
              👉 demarcheenligne.fr n'est pas affilié à l'ANTS.
            </p>
          </div>

          {/* Spacer */}
          <div className="h-24"></div>

          {/* Section header */}
          <div className="text-center mb-10 pt-10 animate-fade-up">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
              Questions fréquentes
            </h3>
            <p className="text-muted-foreground">
              Trouvez rapidement les réponses à vos questions
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-xl border-none px-6 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="text-foreground hover:no-underline text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
