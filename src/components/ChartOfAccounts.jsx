import ScrollReveal from './ScrollReveal';
import BrowserFrame from './BrowserFrame';
import { portfolio } from '../data/portfolio';

const data = portfolio.chartOfAccounts;

function ChartOfAccounts() {
  if (!data) return null;

  return (
    <section id="architecture" className="relative border-t border-line px-6 py-24 lg:px-10 lg:py-28">
      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <ScrollReveal className="lg:col-span-5">
            <p className="section-kicker mb-4">{data.eyebrow}</p>
            <h2 className="section-title text-3xl md:text-4xl">{data.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{data.lead}</p>

            <ol className="mt-8 space-y-4">
              {data.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-display text-sm font-semibold text-sand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-snow">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 border-l-2 border-sand/60 pl-4 text-sm leading-relaxed text-fog">
              {data.footer}
            </p>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7" stagger={80}>
            <BrowserFrame
              src={data.image}
              url="mohsin.dev/chart-of-accounts"
              alt="ERP Structure and General Ledger Flow"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default ChartOfAccounts;
