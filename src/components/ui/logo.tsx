import { cn } from "@/lib/utils";

const BRLLogoIcon = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn("h-8 w-8 rounded-md bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/50", className)} {...props} />
  );

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <BRLLogoIcon />
      <span className="text-xl font-bold tracking-tight text-foreground text-glow">
        BRL Dynamics
      </span>
    </div>
  );
}
