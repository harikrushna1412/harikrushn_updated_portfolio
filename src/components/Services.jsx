import { LuSmartphone, LuSparkles, LuMapPin, LuWifiOff, LuServer, LuRocket, LuCheck } from 'react-icons/lu';
import { Stage, Lift } from './Motion';
import SectionHeader from './SectionHeader';

/*
 * What a client or team can hire him for. Every service maps to work already
 * shipped (named in "proof"), so nothing here is aspirational.
 */
const services = [
  {
    Icon: LuSmartphone,
    title: 'Cross-platform app development',
    body: 'One Flutter codebase for Android, iOS and the web, built on clean, feature-first architecture.',
    points: ['Riverpod, Bloc or Provider', 'Adaptive, accessible UI', 'Custom animations'],
    proof: '25+ apps shipped',
  },
  {
    Icon: LuSparkles,
    title: 'AI-powered features',
    body: 'OpenAI API integration with careful prompt and context design, so output is useful, consistent and affordable.',
    points: ['Personalised recommendations', 'Content generation', 'Context optimisation'],
    proof: 'PhotoSpot AI Trip Planner',
  },
  {
    Icon: LuMapPin,
    title: 'Maps & real-time location',
    body: 'Live tracking, geofencing and background location that stay accurate without draining the battery.',
    points: ['Google & Apple Maps', 'Presence & movement alerts', 'Marker clustering'],
    proof: 'Dscvr, PhotoSpot',
  },
  {
    Icon: LuWifiOff,
    title: 'Offline-first apps',
    body: 'Every feature works without a connection, and data syncs seamlessly once the device is back online.',
    points: ['Local storage & queues', 'Conflict-safe sync', 'Daily local notifications'],
    proof: 'MTV App, Quote App',
  },
  {
    Icon: LuServer,
    title: 'Backend & integrations',
    body: 'Firebase, REST and GraphQL backends, plus the payments, purchases and deep links an app needs.',
    points: ['Firebase Auth, Firestore, Functions', 'In-app purchases & gateways', 'Next.js & Node.js'],
    proof: 'PhotoSpot web + API, COC Admin',
  },
  {
    Icon: LuRocket,
    title: 'Release, quality & performance',
    body: 'From TestFlight to both stores, with CI/CD, crash monitoring and performance tracking built in.',
    points: ['CI/CD pipelines', 'Crashlytics & monitoring', 'App security & privacy'],
    proof: '100% crash-free on PhotoSpot',
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-paper-2/60">
      <div className="container-x">
        <SectionHeader
          num="02"
          label="services"
          title="What I can build"
          accent="for your product."
          lead="From the first architecture decision to the store listing: the work I take on end to end, each backed by an app that is already live."
        />

        <Stage as="ul" className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map(({ Icon, title, body, points, proof }, i) => (
            <Lift key={title} delay={i * 80} as="li" className="card card-hover glow-card p-6 md:p-7 flex flex-col">
              <span className="icon-tile"><Icon size={20} aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2.5 text-sm text-muted leading-relaxed">{body}</p>
              <ul className="mt-5 space-y-2">
                {points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-ink-soft">
                    <LuCheck className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 mono text-[0.72rem] text-faint">
                <span className="text-sky">↳</span> {proof}
              </p>
            </Lift>
          ))}
        </Stage>
      </div>
    </section>
  );
}
