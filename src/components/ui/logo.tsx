import { cn } from "@/lib/utils";

const BRLLogoIcon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <div className={cn("h-6 w-6 rounded-sm bg-primary", className)} {...props} />
  );

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <BRLLogoIcon className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        BRL Dynamics
      </span>
    </div>
  );
}
