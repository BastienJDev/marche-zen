import { cn } from "@/lib/utils";

interface StepCardProps {
  stepNumber: number;
  title: string;
  description?: string;
  className?: string;
  delay?: number;
}

export const StepCard = ({ stepNumber, title, description, className, delay = 0 }: StepCardProps) => {
  return (
    <div 
      className={cn(
        "relative bg-card rounded-2xl p-6 shadow-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-xl">
          {stepNumber}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
