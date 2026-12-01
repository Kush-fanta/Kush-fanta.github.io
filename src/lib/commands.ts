// Shared navigation helpers used by the hero terminal, the command palette and the nav.

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Smoothly scroll to a home-page section; navigates home first when on another page. */
export function goToSection(id: SectionId | "top") {
  if (typeof window === "undefined") return;
  const onHome = window.location.pathname === "/" || window.location.pathname === "";
  if (!onHome) {
    window.location.href = id === "top" ? "/" : `/#${id}`;
    return;
  }
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element | number, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(id === "top" ? 0 : el, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
}

/** Open the ⌘K command palette from anywhere. */
export function openPalette() {
  window.dispatchEvent(new CustomEvent("open-command-palette"));
}
