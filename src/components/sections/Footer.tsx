import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PaletteHint } from "./PaletteHint";

// Build-time year (static export), so this stays a plain server component.
const year = new Date().getFullYear();

const links = [
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm text-fg">
            © {year} {profile.name}
          </p>
          <p className="font-mono text-xs text-dim">
            <span className="text-green">$</span> Built with Next.js · Tailwind · three.js · Motion
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ul className="flex items-center gap-1">
            {links.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  aria-label={external ? `${label} (opens in a new tab)` : label}
                  className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-green"
                >
                  <Icon size={17} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <PaletteHint />
        </div>
      </div>
    </footer>
  );
}
