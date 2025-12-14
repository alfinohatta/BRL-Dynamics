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
       <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
       <div className="absolute -z-10 left-1/2 top-0 h-32 w-full -translate-x-1/2 bg-gradient-to-b from-primary/10 to-transparent blur-3xl" />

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
