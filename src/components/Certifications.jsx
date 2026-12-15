import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const certifications = portfolio.certifications || [];

function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="relative border-t border-line px-6 py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-10 grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-4">Microsoft Certified</p>
            <h2 className="section-title text-4xl md:text-5xl">Licenses &amp; certifications.</h2>
          </div>
          <p className="section-lede lg:col-span-7 lg:max-w-none">
            Official Microsoft credentials supporting Business Central development and Power BI analytics delivery.
          </p>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, idx) => (
            <ScrollReveal
              key={cert.credentialId}
              stagger={idx * 60}
              className="rounded-2xl border border-line bg-panel/40 p-6 md:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-ink">
                  <svg viewBox="0 0 23 23" className="h-6 w-6" aria-hidden>
                    <rect width="10" height="10" fill="#F25022" />
                    <rect x="12" width="10" height="10" fill="#7FBA00" />
                    <rect y="12" width="10" height="10" fill="#00A4EF" />
                    <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-sand uppercase">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-snow">{cert.name}</h3>
                  <p className="mt-3 text-sm text-muted">
                    Issued {cert.issued}
                    <span className="mx-2 text-line">·</span>
                    Expires {cert.expires}
                  </p>
                  <p className="mt-2 break-all text-xs text-fog/70">
                    Credential ID: {cert.credentialId}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
