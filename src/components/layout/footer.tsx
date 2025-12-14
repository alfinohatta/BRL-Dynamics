import { Logo } from "@/components/ui/logo";
import { NAV_LINKS } from "@/lib/constants";
import { Github, Linkedin, Twitter, Youtube } from "lucide-react";

const platformLinks = NAV_LINKS.filter(link => ["#services", "#collections", "#pricing"].includes(link.href));
const companyLinks = NAV_LINKS.filter(link => ["#about", "#careers", "#contact", "#events"].includes(link.href));
const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
];

const socialLinks = [
  { href: "#", icon: Twitter },
  { href: "#", icon: Linkedin },
  { href: "#", icon: Github },
  { href: "#", icon: Youtube },
];


export default function Footer() {
  return (
    <footer className="relative border-t border-primary/20 bg-background overflow-hidden">
        <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 50% at 50% -20%, hsl(var(--primary) / 0.1), transparent)
          `,
        }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          
          <div className="md:col-span-2 lg:col-span-2">
            <a href="#home" className="mb-4 inline-block">
              <Logo />
            </a>
            <p className="text-muted-foreground max-w-sm">
                Architecting the on-chain financial reality for Brazil with our secure, regulated, and infinitely programmable infrastructure.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 text-glow">Platform</h3>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors hover:text-glow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-glow">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors hover:text-glow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 text-glow">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors hover:text-glow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground order-2 sm:order-1 mt-4 sm:mt-0">
                &copy; {new Date().getFullYear()} BRL Dynamics. All rights reserved.
            </p>
            <div className="flex space-x-4 order-1 sm:order-2">
                {socialLinks.map((link, index) => (
                    <a key={index} href={link.href} className="text-muted-foreground hover:text-accent transition-colors">
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">Social media link</span>
                    </a>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
