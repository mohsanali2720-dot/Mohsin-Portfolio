import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { contact } = portfolio;

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line px-6 py-20 lg:px-10 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.08),transparent_55%)]"
        aria-hidden
      />

      <ScrollReveal className="relative mx-auto max-w-[1400px] text-center">
        <p className="section-kicker mb-4">Contact</p>
        <h2 className="font-display mx-auto max-w-3xl text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-tight tracking-tight text-snow">
          Let&apos;s build{' '}
          <span className="text-accent-bright">something real.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm text-muted md:text-base">
          {contact.subtext}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-sand px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent-bright"
            data-cursor="hover"
          >
            {contact.email}
          </a>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-snow transition hover:border-accent-bright/60"
              data-cursor="hover"
            >
              LinkedIn
            </a>
          )}
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">Phone</p>
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="mt-1 inline-block text-sm text-fog hover:text-sand"
              data-cursor="hover"
            >
              {contact.phone}
            </a>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">Location</p>
            <p className="mt-1 text-sm text-fog">{contact.location}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Contact;
