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
      className={cn("container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24", className)}
    >
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className={cn("text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-headline", titleClassName)}>
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-lg text-foreground/80">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
