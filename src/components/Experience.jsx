import { LuGraduationCap, LuZap } from 'react-icons/lu';
import { Stage, Lift } from './Motion';
import SectionHeader from './SectionHeader';

const role = {
  title: 'Senior Flutter Developer',
  org: 'Square Infosoft',
  period: 'Jan 2022 — Present',
  meta: 'Gujarat, India',
  points: [
    'Lead development of production apps for Android, iOS and the web from a single Flutter codebase',
    'Architected PhotoSpot end to end: Flutter apps, a Next.js web app and a Node.js backend on Firebase',
    'Shipped an OpenAI-powered AI Trip Planner with weather-based, personalised itineraries',
    'Built live location tracking, geofencing and background location services for Dscvr',
    'Delivered offline-first apps with seamless sync, in-app purchases and deep linking',
    'Own releases through TestFlight, the App Store and Google Play, with crash monitoring and performance tracking',
  ],
  tags: ['Flutter', 'Dart', 'Firebase', 'OpenAI API', 'Next.js', 'Node.js', 'Google Maps', 'CI/CD'],
};

const study = [
  { title: 'B.E. Information Technology', org: 'Vasad, Gujarat', period: 'CGPA 8.88' },
  { title: 'Higher Secondary Certificate', org: 'Swaminarayan Gurukul Vidyalaya', period: '2016 — 2018' },
  { title: 'Secondary School Certificate', org: 'Swaminarayan Gurukul Vidyalaya', period: '2015 — 2016' },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader
          num="03"
          label="experience"
          title="5+ years shipping Flutter"
          accent="to every platform."
          lead="A career built on owning products end to end: architecture, AI features, releases and the monitoring that keeps them crash-free."
        />

        <div className="mt-14 timeline">
          <Stage className="relative">
            <span className="tl-dot is-current" aria-hidden="true" />
            <Lift className="card p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mono text-xs">
                <span className="text-amber">commit HEAD</span>
                <span className="text-faint">(main)</span>
                <span className="ml-auto chip chip-mono !py-1">{role.period}</span>
              </div>
              <h3 className="mt-4 text-xl md:text-2xl font-semibold text-ink">
                {role.title} <span className="text-muted font-normal">@</span>{' '}
                <span className="text-aurora">{role.org}</span>
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-sm text-faint">{role.meta}</p>
                <span className="avail-badge"><LuZap aria-hidden="true" /> Immediate joiner</span>
              </div>

              <ul className="mt-6 space-y-3">
                {role.points.map((pt, j) => (
                  <li
                    key={pt}
                    className="lift flex gap-3 text-sm md:text-base text-muted leading-relaxed"
                    style={{ '--reveal-delay': `${200 + j * 60}ms` }}
                  >
                    <span aria-hidden="true" className="mono text-teal">+</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {role.tags.map((t) => (
                  <li key={t} className="chip chip-mono">{t}</li>
                ))}
              </ul>
            </Lift>
          </Stage>

          <Stage className="relative mt-6">
            <span className="tl-dot" aria-hidden="true" />
            <Lift className="card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="icon-tile !w-10 !h-10"><LuGraduationCap size={20} aria-hidden="true" /></span>
                <div>
                  <p className="mono text-xs text-amber">initial commit</p>
                  <h3 className="text-lg font-semibold text-ink">Education</h3>
                </div>
              </div>
              <ul className="mt-6 divide-y divide-line-soft">
                {study.map((s) => (
                  <li key={s.title} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <p className="text-base font-medium text-ink">{s.title}</p>
                      <p className="text-sm text-muted">{s.org}</p>
                    </div>
                    <span className="mono text-xs text-faint">{s.period}</span>
                  </li>
                ))}
              </ul>
            </Lift>
          </Stage>
        </div>
      </div>
    </section>
  );
}
