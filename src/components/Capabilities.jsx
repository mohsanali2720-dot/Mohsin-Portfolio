import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const items = portfolio.capabilities || [];

function Capabilities() {
  if (items.length === 0) return null;

  return (
    <section id="capabilities" className="relative border-t border-line px-6 py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-4">Capability stack</p>
            <h2 className="section-title text-3xl md:text-4xl">
              What I bring to a serious delivery team.
            </h2>
          </div>
          <p className="section-lede lg:col-span-7 lg:max-w-none">
            Business Central, POS, Power BI, Chart of Accounts, integrations, and mobile selling — one focused delivery stack.
          </p>
        </ScrollReveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, idx) => (
            <ScrollReveal
              key={item.title}
              stagger={(idx % 3) * 40}
              className="capability-tile bg-ink-soft p-6 transition duration-500 hover:bg-panel md:p-8"
            >
              <p className="font-display text-xs font-semibold tracking-[0.24em] text-sand uppercase">
                {String(idx + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-lg font-bold text-snow md:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Capabilities;
