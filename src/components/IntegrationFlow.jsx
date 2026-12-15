import ScrollReveal from './ScrollReveal';
import BrowserFrame from './BrowserFrame';
import { portfolio } from '../data/portfolio';

const data = portfolio.integration;

function IntegrationFlow() {
  if (!data) return null;

  return (
    <section id="integration" className="relative border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <ScrollReveal className="order-2 lg:order-1 lg:col-span-7">
            <BrowserFrame
              src={data.image}
              url="mohsin.dev/erp-crm-integration"
              alt="ERP CRM Point to Point Integration Flow"
            />
          </ScrollReveal>

          <ScrollReveal className="order-1 lg:order-2 lg:col-span-5" stagger={80}>
            <p className="section-kicker mb-4">{data.eyebrow}</p>
            <h2 className="section-title text-4xl md:text-5xl">{data.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{data.lead}</p>

            <ul className="mt-10 space-y-4">
              {data.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent-bright" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default IntegrationFlow;
