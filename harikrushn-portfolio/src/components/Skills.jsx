import { LuSmartphone, LuBoxes, LuSparkles, LuServer, LuMapPin, LuRocket, LuUsers } from 'react-icons/lu';
import { Stage, Lift } from './Motion';
import SectionHeader from './SectionHeader';

/* Grouped exactly as on the resume. No proficiency bars: they'd be invented data. */
const groups = [
  { Icon: LuSmartphone, title: 'Mobile & frontend', skills: ['Flutter', 'Dart', 'Responsive UI', 'Adaptive layouts', 'Custom animations', 'Accessibility', 'Performance optimisation', 'Material Design', 'Cupertino'] },
  { Icon: LuBoxes, title: 'Architecture & state', skills: ['Clean Architecture', 'MVC', 'MVVM', 'Feature-first', 'Provider', 'Riverpod', 'Bloc', 'Cubit', 'Dependency injection', 'Modular design'] },
  { Icon: LuSparkles, title: 'AI & intelligent systems', skills: ['OpenAI API', 'Prompt engineering', 'AI recommendations', 'AI-assisted debugging', 'Content generation', 'Context management'], hot: true },
  { Icon: LuServer, title: 'Backend & integrations', skills: ['REST APIs', 'GraphQL', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Crashlytics', 'Third-party SDKs', 'Payment gateways', 'In-app purchases', 'Deep linking'] },
  { Icon: LuMapPin, title: 'Maps, location & real-time', skills: ['Google Maps', 'Apple Maps', 'Live tracking', 'Geofencing', 'Background location', 'Route optimisation', 'Presence detection'] },
  { Icon: LuRocket, title: 'DevOps, release & quality', skills: ['CI/CD pipelines', 'Play Store', 'App Store', 'Crash monitoring', 'Performance tracking', 'App security', 'Data privacy', 'SEO'] },
  { Icon: LuUsers, title: 'Ways of working', skills: ['Ownership-driven', 'Product thinking', 'Client communication', 'Cross-functional teams', 'Project leadership', 'System design'] },
];

export default function Skills() {
  return (
    <section id="skills" className="section bg-paper-2/60">
      <div className="container-x">
        <SectionHeader
          num="06"
          label="skills"
          title="The stack behind"
          accent="25+ shipped apps."
        />

        <Stage as="ul" className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map(({ Icon, title, skills, hot }, i) => (
            <Lift
              key={title}
              delay={i * 70}
              as="li"
              className={`card card-hover p-6 ${i === groups.length - 1 ? 'lg:col-span-3' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="icon-tile !w-9 !h-9 !rounded-lg" style={hot ? { color: 'var(--color-violet)' } : undefined}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h3 className="text-[0.95rem] font-semibold text-ink">{title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <li key={s} className="chip chip-mono">{s}</li>
                ))}
              </ul>
            </Lift>
          ))}
        </Stage>
      </div>
    </section>
  );
}
