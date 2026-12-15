import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { about, personal } = portfolio;
const paragraphs = about.body.split('\n\n').filter(Boolean);

function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-line px-6 py-24 lg:px-10 lg:py-28">
      <ScrollReveal className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="section-kicker mb-4">About</p>
            <h2 className="section-title text-4xl md:text-5xl">
              Building ERP
              <br />
              <span className="text-sand">that ships.</span>
            </h2>
            <p className="mt-5 text-sm text-muted">
              {personal.displayName}
              <br />
              {personal.location}
            </p>
            <div className="mt-8">
              <img
                src={personal.image}
                alt={personal.name}
                className="h-52 w-44 rounded-2xl object-cover opacity-90 grayscale transition duration-700 hover:grayscale-0"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-fog md:text-2xl md:leading-relaxed">
              {paragraphs[0]}
            </p>
            {paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                {p}
              </p>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default About;
