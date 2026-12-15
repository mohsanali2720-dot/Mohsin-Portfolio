import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const experience = portfolio.experience || [];

function Experience() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="relative border-t border-line px-6 py-24 lg:px-10 lg:py-28">
      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-10 grid gap-6 border-b border-line pb-10 lg:mb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-4">Career · 5+ years</p>
            <h2 className="section-title text-4xl md:text-5xl">Where I&apos;ve made impact.</h2>
          </div>
          <p className="section-lede lg:col-span-7 lg:max-w-none">
            From custom .NET and POS foundations through Dynamics AX into Business Central consulting — five years of ERP, retail, mobile POS, reporting, and integration delivery.
          </p>
        </ScrollReveal>

        <div className="space-y-6">
          {experience.map((job, idx) => (
            <ScrollReveal
              key={`${job.company}-${idx}`}
              stagger={Math.min(idx * 50, 150)}
              className="group rounded-2xl border border-line bg-panel/30 p-6 transition hover:bg-panel/50 md:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <div className="flex items-start gap-4">
                    {job.logo && (
                      <img
                        src={job.logo}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-xl border border-line bg-ink object-contain p-1.5"
                      />
                    )}
                    <div>
                      <p className="font-display text-sm font-semibold tracking-wide text-sand">
                        {String(idx + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-snow transition group-hover:text-accent-bright md:text-2xl">
                        {job.role}
                      </h3>
                      {job.website && job.website !== '#' ? (
                        <a
                          href={job.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block text-sm font-medium text-fog hover:text-sand"
                          data-cursor="hover"
                        >
                          {job.company} ↗
                        </a>
                      ) : (
                        <p className="mt-2 text-sm font-medium text-fog">{job.company}</p>
                      )}
                      <p className="mt-3 text-sm text-muted">
                        {job.period}
                        <span className="mx-2 text-line">·</span>
                        {job.location}
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:col-span-8">
                  {job.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-px w-3 shrink-0 bg-sand" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
