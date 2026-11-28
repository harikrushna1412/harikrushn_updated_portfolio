import { LuSparkles, LuMapPin, LuWifiOff, LuLayers, LuShieldCheck, LuCompass } from 'react-icons/lu';
import { Stage, BlurIn, Lift } from './Motion';
import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';

const focus = [
  { Icon: LuSparkles, title: 'AI in production', body: 'OpenAI-powered trip planning, recommendations and content generation in live apps.' },
  { Icon: LuMapPin, title: 'Maps & location', body: 'Live tracking, geofencing, background location, route guidance and marker clustering.' },
  { Icon: LuWifiOff, title: 'Offline-first', body: 'Apps that work fully without a connection and sync seamlessly when it returns.' },
  { Icon: LuLayers, title: 'Full-stack delivery', body: 'Flutter apps alongside Next.js web and Node.js backends on Firebase.' },
  { Icon: LuShieldCheck, title: 'Release & quality', body: 'CI/CD, store releases, crash monitoring and performance tracking.' },
  { Icon: LuCompass, title: 'Ownership', body: 'End-to-end leadership, from business requirements to scalable architecture.' },
];

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Current role', value: `${profile.role}, ${profile.company}` },
  { label: 'Availability', value: profile.availability, highlight: true },
  { label: 'Education', value: 'B.E. IT · CGPA 8.88' },
];

/* A small Dart file that says the same thing as the copy, for developers. */
function CodeCard() {
  const L = ({ n, children }) => (
    <div>
      <span className="ln">{n}</span>
      {children}
    </div>
  );
  return (
    <div className="window">
      <div className="window-bar">
        <i /><i /><i />
        <span className="ml-3 mono text-[0.7rem] text-faint">lib/harikrushn.dart</span>
      </div>
      <pre className="code p-4 md:p-5 overflow-x-auto" aria-label="Profile summary written as Dart code">
        <L n={1}><span className="k">final</span> developer = <span className="t">Developer</span>(</L>
        <L n={2}>{'  '}name: <span className="s">'Harikrushn Moradiya'</span>,</L>
        <L n={3}>{'  '}role: <span className="s">'Senior Flutter Developer'</span>,</L>
        <L n={4}>{'  '}experience: <span className="n">5</span>, <span className="c">// years</span></L>
        <L n={5}>{'  '}appsShipped: <span className="n">25</span>,</L>
        <L n={6}>{'  '}platforms: [<span className="s">'Android'</span>, <span className="s">'iOS'</span>, <span className="s">'Web'</span>],</L>
        <L n={7}>{'  '}ai: [<span className="s">'OpenAI API'</span>, <span className="s">'Prompt engineering'</span>],</L>
        <L n={8}>{'  '}architecture: <span className="s">'Clean · Feature-first'</span>,</L>
        <L n={9}>);</L>
        <L n={10}> </L>
        <L n={11}><span className="k">void</span> <span className="t">main</span>() =&gt; runApp(developer.ship());</L>
      </pre>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeader
          num="01"
          label="about"
          title="Clean architecture first."
          accent="AI where it adds real value."
        />

        <div className="mt-14 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 [&>*]:min-w-0">
          <Stage>
            <BlurIn className="space-y-5 text-base md:text-[1.0625rem] text-muted leading-relaxed max-w-xl">
              <p>
                I&rsquo;m a <strong className="text-ink font-semibold">senior Flutter developer</strong> who
                architects and ships scalable, high-performance apps for Android, iOS and the
                web from a single codebase. Clean architecture, performance and crash-free
                stability are what I care about most.
              </p>
              <p>
                I build AI into products, not just into my workflow.{' '}
                <strong className="text-ink font-semibold">PhotoSpot&rsquo;s AI Trip Planner</strong> uses
                the OpenAI API to write personalised itineraries with weather-aware advice, and I
                work daily on prompt engineering and context optimisation for features like it.
              </p>
              <p>
                AI tools also speed up how I work: problem analysis, architecture planning,
                debugging and rapid prototyping. The result is faster delivery without giving up
                code quality, and systems that hold up in real production use.
              </p>
            </BlurIn>

            <dl className="mt-10 grid grid-cols-2 gap-3 max-w-xl">
              {facts.map((f, i) => (
                <Lift key={f.label} delay={200 + i * 70} className={`card p-4 ${f.highlight ? 'card-avail' : ''}`}>
                  <dt className="mono text-[0.68rem] uppercase tracking-wider text-faint">{f.label}</dt>
                  <dd className={`mt-1.5 text-sm font-medium ${f.highlight ? 'text-ok inline-flex items-center gap-2' : 'text-ink'}`}>
                    {f.highlight && <span className="ping" aria-hidden="true" />}
                    {f.value}
                  </dd>
                </Lift>
              ))}
            </dl>
          </Stage>

          <Stage className="space-y-6">
            <Lift>
              <CodeCard />
            </Lift>
            <ul className="grid sm:grid-cols-2 gap-3">
              {focus.map(({ Icon, title, body }, i) => (
                <Lift key={title} delay={120 + i * 70} as="li" className="card card-hover p-5">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile !w-9 !h-9 !rounded-lg"><Icon aria-hidden="true" /></span>
                    <h3 className="text-[0.95rem] font-semibold text-ink">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{body}</p>
                </Lift>
              ))}
            </ul>
          </Stage>
        </div>
      </div>
    </section>
  );
}
