import { Stage, Lift, CountUp } from './Motion';
import { stats } from '../data/projects';

const tech = [
  'Flutter', 'Dart', 'OpenAI API', 'Firebase', 'Riverpod', 'Bloc', 'Clean Architecture',
  'Google Maps', 'Geofencing', 'Next.js', 'Node.js', 'GraphQL', 'In-app purchases', 'CI/CD',
];

export default function Stats() {
  const run = [...tech, ...tech]; // rendered twice so the loop has no seam

  return (
    <section aria-label="Highlights" className="relative pb-6">
      <Stage className="container-x">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {stats.map((s, i) => (
            <Lift key={s.label} delay={i * 90} as="li" className="card glow-card p-5 md:p-6">
              <p className="display text-[clamp(2rem,4.5vw,2.9rem)] text-ink leading-none">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted leading-snug">{s.label}</p>
            </Lift>
          ))}
        </ul>
      </Stage>

      <div className="mt-16 md:mt-20 border-y border-line-soft py-6 md:py-7">
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track" style={{ '--marquee-duration': '50s' }}>
            {run.map((t, i) => (
              <span key={`${t}-${i}`} className="marquee-item">
                <b>/</b>
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">Core technologies: {tech.join(', ')}.</p>
      </div>
    </section>
  );
}
