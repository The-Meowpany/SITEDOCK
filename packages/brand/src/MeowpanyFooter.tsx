"use client";

import { useEffect } from "react";
import { WORDMARK_SVG } from "./logos";

export type BrandLocale = "en" | "es";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface MeowpanyFooterProps {
  locale: BrandLocale;
  /** The app's own columns, shown before "The Meowpany" column. Up to three. */
  columns?: FooterColumn[];
}

const SITE = "https://meowpany.us.ci";

/** The studio's standard texts, the same as meowpany-web's footer (src/shared/i18n.ts there). */
const COPY = {
  es: {
    blurb: "Estudio de ingeniería de software. Sitios, apps y sistemas a medida, con alcance y precio por escrito.",
    meta: "Uruguay · Trabajo remoto · Español e inglés",
    reply: "Le respondemos en menos de un día hábil.",
    company: "The Meowpany",
    website: "Sitio web",
    about: "Nosotros",
    contact: "Contacto",
    cookies: "Sin cookies de seguimiento",
    legal: "Legal",
    privacy: "Privacidad",
    terms: "Términos",
    madeWith: "Cuidadosamente desarrollado por humanos en",
    paths: { about: "/nosotros/", contact: "/contacto/", privacy: "/privacidad/", terms: "/terminos/", home: "/" },
  },
  en: {
    blurb: "A software engineering studio. Custom sites, apps and systems, with scope and price in writing.",
    meta: "Uruguay · Remote · Spanish and English",
    reply: "We reply within one business day.",
    company: "The Meowpany",
    website: "Website",
    about: "About",
    contact: "Contact",
    cookies: "No tracking cookies",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    madeWith: "Carefully assembled by humans at",
    paths: { about: "/en/about/", contact: "/en/contact/", privacy: "/en/privacy/", terms: "/en/terms/", home: "/en/" },
  },
} as const;

const EMAIL = "themeowpany+contacto@gmail.com";

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * The Meowpany footer, the same model as meowpany-web's: logo, blurb and contact, link columns
 * that fold on phones, the legal row and the studio signature. Styles: kit/footer.css.
 */
export function MeowpanyFooter({ locale, columns = [] }: MeowpanyFooterProps) {
  const copy = COPY[locale];
  const all: FooterColumn[] = [
    ...columns.slice(0, 3),
    {
      title: copy.company,
      links: [
        { label: copy.website, href: SITE + copy.paths.home },
        { label: copy.about, href: SITE + copy.paths.about },
        { label: copy.contact, href: SITE + copy.paths.contact },
      ],
    },
  ];

  // On phones the columns start folded; from the tablet width up they stay open (kit/footer.js).
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 641px)");
    const sync = () => {
      document.querySelectorAll<HTMLDetailsElement>(".mp-footer [data-foot-column]").forEach((column) => {
        column.open = wide.matches;
        const summary = column.querySelector("summary");
        if (summary) summary.tabIndex = wide.matches ? -1 : 0;
      });
    };
    sync();
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);

  return (
    <footer className="mp-footer">
      <div className="wrap grid">
        <div className="brand">
          <a className="home" href={SITE + copy.paths.home} aria-label="The Meowpany">
            <span className="mp-logo" style={{ height: 25 }} dangerouslySetInnerHTML={{ __html: WORDMARK_SVG }} />
          </a>
          <p className="blurb">{copy.blurb}</p>
          <div className="contact">
            <p className="meta">{copy.meta}</p>
            <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p className="reply">{copy.reply}</p>
          </div>
        </div>
        {all.map((column) => (
          <details className="col" data-foot-column open key={column.title}>
            <summary>
              <h2>{column.title}</h2>
              <Chevron />
            </summary>
            <nav aria-label={column.title}>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        ))}
      </div>
      <div className="wrap legal">
        <div className="copy">
          <p className="cookies">{copy.cookies}</p>
        </div>
        <div className="end">
          <nav aria-label={copy.legal}>
            <a href={SITE + copy.paths.privacy}>{copy.privacy}</a>
            <a href={SITE + copy.paths.terms}>{copy.terms}</a>
          </nav>
        </div>
      </div>
      <div className="mp-made-by">
        <p>
          {copy.madeWith} <a href={SITE + copy.paths.home}>The Meowpany</a>
        </p>
      </div>
    </footer>
  );
}
