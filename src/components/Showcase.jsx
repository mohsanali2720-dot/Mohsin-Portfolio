import ScrollReveal from './ScrollReveal';
import BrowserFrame from './BrowserFrame';
import { portfolio } from '../data/portfolio';

const items = portfolio.showcase || [];

function Showcase() {
  if (items.length === 0) return null;

  return (
    <section id="showcase" className="relative border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <p
        className="pointer-events-none absolute -right-2 top-16 font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none text-white/[0.03] select-none"
        aria-hidden
      >
        03
      </p>

      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-10 grid gap-4 lg:mb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-4">Selected delivery</p>
            <h2 className="section-title text-4xl md:text-5xl">
              Systems that run the floor.
            </h2>
          </div>
          <p className="section-lede mt-0 text-base md:text-lg lg:col-span-7 lg:max-w-none">
            POS, Business Central, Power BI, CRM analytics, and mobile application selling — real product surfaces from Rana Mohsin&apos;s delivery work.
          </p>
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-2 xl:gap-12">
          {items.map((item, idx) => (
            <ScrollReveal
              key={item.title}
              stagger={(idx % 4) * 60}
              className="group showcase-card"
            >
              <BrowserFrame
                src={item.image}
                url={`mohsin.dev/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                alt={item.title}
              />
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-sand uppercase">
                  {String(idx + 1).padStart(2, '0')} · {item.subtitle}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-snow transition group-hover:text-accent-bright md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-[0.95rem]">
                  {item.description}
                </p>
                <p className="mt-4 text-[11px] font-medium tracking-wide text-fog/70">
                  {item.tags.join(' · ')}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Showcase;
