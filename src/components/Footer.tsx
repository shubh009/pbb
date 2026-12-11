import { Link } from "react-router-dom";
import {
  InstagramLogo,
  FacebookLogo,
  LinkedinLogo,
  WhatsappLogo,
  YoutubeLogo,
  MapPin,
  PhoneCall,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { navProjects } from "@/lib/projects";
import { site, telLink, whatsappLink } from "@/lib/site.config";

/**
 * Footer as a real section: ADC mark + tagline, live-project links only,
 * both addresses, and legal links in the small print.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramLogo },
    { href: "#", label: "Facebook", Icon: FacebookLogo },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
    { href: "#", label: "YouTube", Icon: YoutubeLogo },
    { href: whatsappLink("Hello ADC, I would like to know more about your projects."), label: "WhatsApp", Icon: WhatsappLogo },
  ];

  return (
    <footer className="relative overflow-hidden bg-green text-pearl">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="container-x relative pb-24 pt-24 md:pb-12 md:pt-32">
        <div className="grid gap-14 md:grid-cols-12">
          {/* mark + tagline + social */}
          <div className="md:col-span-4">
            <img
              src="/logos/AdcWbsite-Logo-Footer.png"
              alt={site.legalName}
              className="h-10 sm:h-12 md:h-18 w-auto object-contain object-left"
            />
            <p className="mt-4 max-w-s text-[0.90rem] leading-[1.85] text-pearl/65">
              Crafting spaces and shaping communities since 2001.
            </p>
            <p className="mt-4 max-w-s text-[0.90rem] leading-[1.85] text-pearl/65">
              CIN. U70102PB2006PTC030555
            </p>
            {socials.length > 0 && (
              <div className="mt-7 flex gap-5">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href !== "#" ? "_blank" : undefined}
                    rel={href !== "#" ? "noreferrer" : undefined}
                    onClick={href === "#" ? (e) => e.preventDefault() : undefined}
                    aria-label={label}
                    className="text-pearl/60 transition-colors duration-300 hover:text-saffron"
                  >
                    <Icon size={20} weight="regular" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* addresses */}
          <div className="md:col-span-4">
            <div className="space-y-8">
              <div>
                <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
                  Mailing Address
                </p>
                <a
                  href={site.mailingAddress.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 flex gap-3 text-[0.95rem] leading-relaxed text-pearl/75 transition-colors hover:text-pearl"
                >
                  <MapPin size={17} weight="thin" className="mt-0.5 shrink-0 text-saffron" />
                  <span>
                    {site.mailingAddress.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </a>
              </div>
              <div>
                <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
                  Corporate Office
                </p>
                <div className="mt-4 space-y-3.5 text-[0.95rem] text-pearl/75">
                  <a
                    href={site.corporateOffice.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex gap-3 leading-relaxed transition-colors hover:text-pearl"
                  >
                    <MapPin size={17} weight="thin" className="mt-0.5 shrink-0 text-saffron" />
                    <span>
                      {site.corporateOffice.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </a>
                  <a
                    href={telLink(site.phonePrimary)}
                    className="flex items-center gap-3 transition-colors hover:text-pearl"
                  >
                    <PhoneCall size={17} weight="thin" className="shrink-0 text-saffron" />
                    <span>{site.phonePrimary}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 break-all transition-colors hover:text-pearl"
                  >
                    <EnvelopeSimple size={17} weight="thin" className="shrink-0 text-saffron" />
                    <span>{site.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* links */}
          <nav className="md:col-span-2" aria-label="Important links">
            <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
              Important Links
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                { to: "/story", label: "Our Story" },
                { to: "/leadership", label: "Leadership" },
                { to: "/contact", label: "Contact Us" },
                { to: "/legal#terms", label: "Terms & Conditions" },
                { to: "/legal#privacy", label: "Privacy Policy" },
                { to: "/legal#disclaimer", label: "Disclaimer" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-[0.95rem] text-pearl/75 transition-colors duration-300 hover:text-pearl"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Projects">
            <p className="font-ui text-[0.6rem] uppercase tracking-[0.3em] text-sandstone/90">
              Projects
            </p>
            <ul className="mt-6 space-y-3.5">
              {navProjects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/${p.slug}`}
                    className="text-[0.95rem] text-pearl/75 transition-colors duration-300 hover:text-pearl"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* small print */}
        <div className="mt-20 flex flex-col gap-4 border-t border-pearl/12 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="font-ui text-[0.62rem] tracking-[0.08em] text-pearl/45">
            © {year} {site.legalName} All rights reserved.
            <span aria-hidden="true" className="px-2 text-pearl/25">
              ·
            </span>
            <a
              href="https://propacity.in/"
              target="_blank"
              rel="noreferrer"
              aria-label="Website by Propacity Proptech Pvt Ltd"
              className="group inline-flex items-baseline gap-1.5 align-baseline text-pearl/40 transition-colors duration-300 hover:text-pearl/70"
            >
              <span>Website by</span>
              <span className="relative font-medium tracking-[0.1em] text-pearl/65 transition-colors duration-300 group-hover:text-saffron">
                Propacity
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-saffron/70 transition-[width] duration-300 ease-out group-hover:w-full"
                />
              </span>
            </a>
          </p>
          <div className="flex flex-wrap gap-6">
            {[
              { to: "/legal#terms", label: "Terms & Conditions" },
              { to: "/legal#privacy", label: "Privacy Policy" },
              { to: "/legal#disclaimer", label: "Disclaimer" },
            ].map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="font-ui text-[0.62rem] uppercase tracking-[0.16em] text-pearl/55 transition-colors duration-300 hover:text-saffron"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
