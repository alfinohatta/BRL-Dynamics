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
      {/* Enhanced background for texture and depth */}
      <div className="absolute inset-0 -z-20 h-full w-full bg-background" />
      <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 50%, hsl(var(--primary) / 0.1), transparent 30%),
            radial-gradient(circle at 85% 30%, hsl(var(--accent) / 0.12), transparent 30%),
            radial-gradient(circle at 50% 90%, hsl(var(--primary) / 0.08), transparent 30%)
          `,
          filter: 'blur(60px)',
        }}
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,hsl(var(--border)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.1)_1px,transparent_1px)] bg-[size:48px_48px] mask-image-radial-gradient(ellipse_100%_50%_at_50%_0%,#000_70%,transparent_100%)" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background to-transparent" />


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
