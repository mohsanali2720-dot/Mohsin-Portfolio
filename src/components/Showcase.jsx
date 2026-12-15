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
        <ScrollReveal className="mb-14 max-w-3xl lg:mb-20">
          <p className="section-kicker mb-4">Selected delivery</p>
          <h2 className="section-title text-4xl md:text-5xl lg:text-6xl">
            Systems that
            <br />
            <span className="text-fog/35">run the floor.</span>
          </h2>
          <p className="section-lede mt-6 text-base md:text-lg">
            POS, Business Central, Power BI, CRM analytics, and mobile selling — real product surfaces from Mohsin Ali&apos;s delivery work, not stock filler.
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
