import PageShell from "@/components/PageShell";
import SplitTitle from "@/components/SplitTitle";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site.config";

/**
 * One legal page, three sections — Terms & Conditions, Privacy Policy,
 * Disclaimer — written conservatively for a real-estate lead-generation
 * site in India. Linked from the footer; anchors allow direct deep links.
 */

const sections = [
  { id: "terms", label: "Terms & Conditions" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "disclaimer", label: "Disclaimer" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-10 first:mt-0">
      <h3 className="font-display text-[1.05rem] uppercase tracking-[0.1em] text-charcoal">
        {title}
      </h3>
      <div className="mt-4 space-y-4 text-[0.98rem] leading-[1.9] text-charcoal/70">{children}</div>
    </div>
  );
}

export default function Legal() {
  return (
    <PageShell>
      <section className="bg-ivory pb-24 pt-44 md:pb-32 md:pt-56">
        <div className="container-x">
          <Reveal>
            <p className="kicker">Legal</p>
          </Reveal>
          <SplitTitle
            as="h1"
            text="The fine print, in plain terms"
            className="h-display mt-6 max-w-3xl text-charcoal"
          />

          <div className="mt-16 grid gap-16 md:mt-20 md:grid-cols-12">
            {/* sticky section nav */}
            <nav className="hidden md:col-span-3 md:block" aria-label="Legal sections">
              <div className="sticky top-32 space-y-4">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block font-ui text-[0.68rem] uppercase tracking-[0.22em] text-charcoal/55 transition-colors duration-300 hover:text-saffron"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="max-w-3xl md:col-span-8 md:col-start-4">
              {/* ── Terms & Conditions ── */}
              <section id="terms" className="scroll-mt-32">
                <h2 className="h-section text-charcoal">Terms & Conditions</h2>
                <p className="mt-3 font-ui text-[0.62rem] uppercase tracking-[0.24em] text-warmgrey">
                  Last updated: July 2026
                </p>
                <div className="mt-8">
                  <Block title="1. About this website">
                    <p>
                      This website is operated by {site.legalName} ("ADC", "we", "us"),
                      {" "}headquartered in {site.city}, Punjab, India. It exists to present
                      general information about ADC and its real-estate projects and to let
                      interested visitors contact us. By using this website you accept these
                      terms; if you do not accept them, please do not use the website.
                    </p>
                  </Block>
                  <Block title="2. Informational purpose only">
                    <p>
                      Nothing on this website constitutes an offer, an invitation to offer,
                      a booking, an allotment, a brochure under any applicable law, or a
                      legally binding commitment of any kind. All project information —
                      including layouts, master plans, specifications, amenities, imagery,
                      dimensions, areas, timelines and availability — is indicative,
                      subject to change without notice, and subject to the approvals of the
                      competent authorities.
                    </p>
                    <p>
                      Any decision to purchase, book or invest must be made solely on the
                      basis of the definitive project documents, agreements and approvals
                      executed directly with ADC, and on independent verification by the
                      buyer. Visitors are advised to seek independent legal and financial
                      advice before entering into any transaction.
                    </p>
                  </Block>
                  <Block title="3. No transactions on this website">
                    <p>
                      This website does not sell property, accept payments, or conclude
                      contracts. Any payment made to any person on the basis of this
                      website alone is made at the payer's own risk. Official payments, if
                      any, are accepted only through the documented channels ADC confirms
                      in writing.
                    </p>
                  </Block>
                  <Block title="4. Intellectual property">
                    <p>
                      All content on this website — text, photographs, renders, logos,
                      plans and design — belongs to ADC or its licensors and may not be
                      reproduced, distributed or used commercially without prior written
                      permission.
                    </p>
                  </Block>
                  <Block title="5. Limitation of liability">
                    <p>
                      The website is provided on an "as is" and "as available" basis. To
                      the maximum extent permitted by law, ADC disclaims all warranties and
                      shall not be liable for any direct or indirect loss arising from the
                      use of, or reliance on, this website or its content, or from any
                      interruption or error in its availability.
                    </p>
                  </Block>
                  <Block title="6. Third-party links">
                    <p>
                      Links to third-party services (including map services, messaging
                      platforms and document downloads) are provided for convenience. ADC
                      does not control and is not responsible for their content or their
                      handling of your data.
                    </p>
                  </Block>
                  <Block title="7. Governing law">
                    <p>
                      These terms are governed by the laws of India. Courts at Ludhiana,
                      Punjab shall have exclusive jurisdiction over any dispute relating to
                      this website.
                    </p>
                  </Block>
                </div>
              </section>

              {/* ── Privacy Policy ── */}
              <section id="privacy" className="mt-24 scroll-mt-32 border-t border-charcoal/10 pt-16">
                <h2 className="h-section text-charcoal">Privacy Policy</h2>
                <p className="mt-3 font-ui text-[0.62rem] uppercase tracking-[0.24em] text-warmgrey">
                  Last updated: July 2026
                </p>
                <div className="mt-8">
                  <Block title="1. What we collect">
                    <p>
                      When you submit an inquiry or contact form we collect the details you
                      choose to share — typically your name, phone number, email address,
                      the project you are interested in and your message. The website may
                      also collect standard technical data (such as device type, browser,
                      pages visited and approximate location) through cookies and similar
                      technologies, including analytics and advertising tools.
                    </p>
                  </Block>
                  <Block title="2. How we use it">
                    <p>
                      We use your information to respond to your inquiry, share project
                      details you have asked for, improve this website, and — where
                      permitted — inform you about ADC projects and updates. We may use
                      advertising and analytics platforms (for example Meta and Google
                      services) to measure the website's performance and reach people who
                      may be interested in our projects.
                    </p>
                  </Block>
                  <Block title="3. What we do not do">
                    <p>
                      We do not sell your personal information. We share it only with
                      service providers who help us operate this website and our marketing
                      (under obligations of confidentiality), or where required by law.
                    </p>
                  </Block>
                  <Block title="4. Cookies and choices">
                    <p>
                      You can control cookies through your browser settings and opt out of
                      personalised advertising through the settings offered by the
                      relevant platforms. Disabling cookies may affect parts of the
                      website.
                    </p>
                  </Block>
                  <Block title="5. Retention and security">
                    <p>
                      We keep inquiry data only as long as needed for the purposes above
                      and protect it with reasonable technical and organisational
                      safeguards. No method of transmission over the internet is fully
                      secure, and we cannot guarantee absolute security.
                    </p>
                  </Block>
                  <Block title="6. Your rights">
                    <p>
                      You may request access to, correction of, or deletion of your
                      personal information, or withdraw consent to marketing at any time,
                      by writing to{" "}
                      <a className="text-saffron underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                      . We respond to legitimate requests within a reasonable time.
                    </p>
                  </Block>
                  <Block title="7. Updates">
                    <p>
                      We may update this policy from time to time; the latest version will
                      always be available on this page.
                    </p>
                  </Block>
                </div>
              </section>

              {/* ── Disclaimer ── */}
              <section id="disclaimer" className="mt-24 scroll-mt-32 border-t border-charcoal/10 pt-16">
                <h2 className="h-section text-charcoal">Disclaimer</h2>
                <p className="mt-3 font-ui text-[0.62rem] uppercase tracking-[0.24em] text-warmgrey">
                  Last updated: July 2026
                </p>
                <div className="mt-8">
                  <Block title="Imagery and renders">
                    <p>
                      Images, visualisations and sketches on this website are artistic
                      impressions of envisaged developments, are indicative only, and may
                      differ from the final construction. Furniture, landscaping and
                      finishes shown are for representation and are not part of any offer
                      unless expressly stated in definitive documents.
                    </p>
                  </Block>
                  <Block title="Project information">
                    <p>
                      Areas, dimensions, specifications, amenities and timelines are
                      approximate and subject to change as may be necessary at the time of
                      construction, or as directed by the competent authorities. Statements
                      about market value or appreciation reflect prevailing market
                      perception, are not promises of future performance, and must not be
                      treated as investment advice.
                    </p>
                  </Block>
                  <Block title="Regulatory">
                    <p>
                      Project registrations and approvals, where applicable, are available
                      for inspection with ADC and with the relevant authorities. Nothing on
                      this website is intended to advertise a project in any manner
                      inconsistent with applicable law, including the Real Estate
                      (Regulation and Development) Act, 2016 and the rules made under it.
                    </p>
                  </Block>
                  <Block title="Questions">
                    <p>
                      For clarification on anything published here, write to{" "}
                      <a className="text-saffron underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>{" "}
                      or call {site.phonePrimary}.
                    </p>
                  </Block>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
