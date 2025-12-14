import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ContentSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  titleClassName?: string;
  description?: string;
};

export function ContentSection({
  id,
  title,
  description,
  children,
  className,
  titleClassName,
}: ContentSectionProps) {
  return (
    <section
      id={id}
      className={cn("container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative overflow-hidden", className)}
    >
      <div className="absolute inset-0 -z-20 h-full w-full bg-background" />
      <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 50% 40% at 20% 30%, hsl(var(--primary) / 0.1), transparent),
            radial-gradient(ellipse 50% 40% at 80% 70%, hsl(var(--accent) / 0.1), transparent)
          `,
        }}
      />
       <div 
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 50%, hsl(var(--primary) / 0.1), transparent 35%),
            radial-gradient(circle at 85% 30%, hsl(var(--accent) / 0.15), transparent 40%),
            radial-gradient(circle at 50% 80%, hsl(var(--primary) / 0.12), transparent 30%)
          `,
          filter: 'blur(100px) saturate(1.8)',
        }}
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,hsl(var(--border)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.05)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-background to-transparent" />
      

      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className={cn("text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-headline text-glow", titleClassName)}>
          {title}
        </h2>
        {description && (
          <p className="mt-6 text-lg text-foreground/80 max-w-3xl mx-auto">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
