import { useMouseParallax } from '../hooks/useMouseParallax';
import { portfolio } from '../data/portfolio';
import { asset } from '../lib/asset';

const { personal, certifications = [] } = portfolio;
const [firstName, ...rest] = personal.name.split(' ');
const lastName = rest.join(' ');

function Hero() {
  const mouse = useMouseParallax(10);

  return (
    <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden px-6 pb-10 pt-24 lg:min-h-[86svh] lg:px-10 lg:pb-12">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-200 ease-out"
        style={{
          backgroundImage: `url(${asset('assets/hero-bg.png')})`,
          transform: `translate(${mouse.x * 0.3}px, ${mouse.y * 0.3}px) scale(1.1)`,
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/35" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/30" aria-hidden />

      <div
        className="orb-drift pointer-events-none absolute -left-32 top-1/4 h-[36rem] w-[36rem] rounded-full bg-accent/15 blur-[140px]"
        aria-hidden
      />
      <div
        className="orb-drift pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-azure/10 blur-[120px]"
        style={{ animationDelay: '-8s' }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 hero-enter">
          <div className="inline-flex items-center gap-2.5">
            <span className="live-dot" aria-hidden />
            <span className="text-[10px] font-semibold tracking-[0.22em] text-fog uppercase">
              Available for work
            </span>
          </div>
          <p className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase">
            {personal.yearsLabel} · {personal.location}
          </p>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="hero-enter-delay section-kicker mb-3">{personal.title}</p>
            <h1 className="hero-enter-delay font-display clip-in text-[clamp(2rem,5.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-snow">
              <span>{firstName} </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-bright via-sand to-azure">
                {lastName}
              </span>
            </h1>
            <p className="hero-enter-delay mt-2 text-sm font-medium text-sand md:text-base">
              ({personal.roleLabel})
            </p>
            <p className="hero-enter-delay-2 mt-4 max-w-2xl text-sm leading-relaxed text-fog md:text-base">
              {personal.tagline}
            </p>
            <div className="hero-enter-delay-3 mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 rounded-full bg-sand px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-accent-bright"
                data-cursor="hover"
              >
                View work
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-snow backdrop-blur-sm transition hover:border-accent/50"
                data-cursor="hover"
              >
                Contact
              </a>
              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-fog transition hover:border-accent/50 hover:text-accent-bright"
                  aria-label="LinkedIn"
                  data-cursor="hover"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="hero-enter-delay-2 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { n: '05+', l: 'Years' },
                { n: 'POS', l: '.NET & Mobile' },
                { n: 'BC', l: 'Dynamics 365' },
                { n: 'PBI', l: 'Reporting' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-line bg-panel/55 px-3.5 py-3 backdrop-blur-sm"
                >
                  <p className="font-display text-xl font-bold text-snow">{s.n}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{s.l}</p>
                </div>
              ))}
            </div>
            {certifications.length > 0 && (
              <div className="mt-2.5 space-y-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.credentialId}
                    className="rounded-xl border border-line bg-ink/55 px-3.5 py-2.5 backdrop-blur-sm"
                  >
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-sand uppercase">
                      Microsoft Certified
                    </p>
                    <p className="mt-1 text-xs font-semibold text-snow md:text-sm">{cert.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
