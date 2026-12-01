import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "./TerminalWindow";
import { CopyEmailButton } from "./CopyEmailButton";

type Link = {
  label: string;
  href: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
  external?: boolean;
  download?: boolean;
};

const links: Link[] = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon, external: true },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon, external: true },
  { label: "Résumé", href: profile.links.resume, Icon: FileDown, download: true },
];

const handle = profile.links.github.split("/").filter(Boolean).pop();

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <SectionHeading id="contact" command="./contact.sh" title="Let's build something" />

      <Reveal>
        <TerminalWindow title="contact.sh" meta="bash" glow>
          <div className="p-5 sm:p-8 md:p-10">
            <p className="max-w-2xl text-lg leading-relaxed text-fg sm:text-xl">
              Open to engineering roles and collaborations. If you&apos;re building something with LLMs, agents or
              the products around them, I&apos;d like to hear about it.
            </p>

            <div className="mt-8 max-w-2xl">
              <CopyEmailButton email={profile.email} />
            </div>

            <ul className="mt-6 flex flex-wrap gap-3">
              {links.map(({ label, href, Icon, external, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    {...(download ? { download: "" } : {})}
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface-2/60 px-4 py-2.5 font-mono text-sm text-fg transition-colors hover:border-green/50 hover:text-green"
                  >
                    <Icon size={16} aria-hidden />
                    {label}
                    {external ? (
                      <>
                        <ArrowUpRight size={14} aria-hidden className="text-dim" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>

            <div aria-hidden className="mt-10 border-t border-line pt-5 font-mono text-xs leading-relaxed text-muted sm:text-sm">
              <p>
                <span className="text-green">$</span> ping {handle}
              </p>
              <p className="break-all text-dim">PING {profile.email}: 56 data bytes</p>
              <p>
                <span className="text-dim">---</span> awaiting your packet{" "}
                <span className="inline-block h-[1.1em] w-2 translate-y-[0.15em] animate-blink bg-green" />
              </p>
            </div>
          </div>
        </TerminalWindow>
      </Reveal>
    </section>
  );
}
