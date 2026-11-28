import { SiAppstore, SiGoogleplay } from 'react-icons/si';
import { LuGlobe, LuArrowUpRight, LuLayoutDashboard } from 'react-icons/lu';
import { Stage, Lift, BlurIn } from './Motion';
import SectionHeader from './SectionHeader';
import { featured, alsoBuilt } from '../data/projects';

function StoreLink({ href, Icon, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="store-btn">
      <Icon aria-hidden="true" />
      {children}
      <LuArrowUpRight className="text-faint" aria-hidden="true" />
    </a>
  );
}

/* Glow follows the pointer across the card (no React re-render). */
const trackGlow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--glow-x', `${((e.clientX - r.left) / r.width) * 100}%`);
};

function ProjectCard({ p, index }) {
  const flip = index % 2 === 1;

  return (
    <Stage>
      <Lift>
        <article
          className="project"
          style={{ '--app': p.color, '--glow-x': flip ? '15%' : '85%' }}
          onPointerMove={trackGlow}
        >
          <div className={`grid lg:grid-cols-2 gap-10 lg:gap-6 items-center [&>*]:min-w-0 p-6 sm:p-8 lg:p-12 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            {/* Copy */}
            <div>
              <div className="flex items-center gap-3">
                {p.logo ? (
                  <img src={p.logo} alt="" width="48" height="48" loading="lazy" decoding="async" className="w-12 h-12 rounded-2xl ring-1 ring-white/10" />
                ) : (
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center ring-1 ring-white/10" style={{ background: 'color-mix(in srgb, var(--app) 18%, var(--color-surface))', color: 'var(--app)' }}>
                    <LuLayoutDashboard size={22} aria-hidden="true" />
                  </span>
                )}
                <div className="leading-tight">
                  <p className="mono text-[0.7rem] uppercase tracking-wider project-eyebrow">{p.category}</p>
                  <p className="mt-1 text-xs text-faint">{p.role}</p>
                </div>
              </div>

              <h3 className="mt-6 display text-[clamp(2rem,4.2vw,3rem)] text-ink">{p.title}</h3>
              <p className="mt-2 text-base md:text-lg text-ink-soft">{p.tagline}</p>
              <p className="mt-4 text-sm md:text-[0.95rem] text-muted leading-relaxed max-w-xl">{p.description}</p>

              {p.storeName && (
                <p className="mt-4 text-sm text-faint">
                  On the stores as <span className="text-ink-soft">{p.storeName}</span>
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {p.metric && <span className="project-pill">{p.metric}</span>}
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                {p.tech.map((t) => (
                  <li key={t} className="chip chip-mono">{t}</li>
                ))}
              </ul>

              {(p.playStore || p.appStore || p.website || p.live) && (
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {p.appStore && <StoreLink href={p.appStore} Icon={SiAppstore}>App Store</StoreLink>}
                  {p.playStore && <StoreLink href={p.playStore} Icon={SiGoogleplay}>Google Play</StoreLink>}
                  {p.website && <StoreLink href={p.website} Icon={LuGlobe}>Website</StoreLink>}
                  {p.live && <StoreLink href={p.live} Icon={LuLayoutDashboard}>Live dashboard</StoreLink>}
                </div>
              )}
            </div>

            {/* Screens */}
            {p.shots?.length > 0 ? (
              <div className="phones">
                {p.shots.slice(0, 3).map((src, i) => (
                  <span key={src} className="phone">
                    <img src={src} alt={`${p.title} app screenshot ${i + 1}`} loading="lazy" decoding="async" width="415" height="900" />
                  </span>
                ))}
              </div>
            ) : p.wideShot ? (
              <div className="wide-shot">
                <img src={p.wideShot} alt={`${p.title} dashboard`} loading="lazy" decoding="async" width="1200" height="900" className="block w-full h-auto" />
              </div>
            ) : null}
          </div>
        </article>
      </Lift>
    </Stage>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section bg-paper-2/60">
      <div className="container-x">
        <SectionHeader
          num="04"
          label="selected work"
          title="25+ apps shipped."
          accent="Real products, real users."
          lead="The headline projects, each shown with its own screenshots and brand colour, and each one live in production."
        />

        <div className="mt-14 space-y-6 md:space-y-8">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>

        {alsoBuilt.length > 0 && (
          <Stage className="mt-16 card p-6 md:p-8">
            <BlurIn>
              <p className="mono text-xs text-faint"><span className="text-sky">$</span> ls ./also-shipped</p>
              <h3 className="mt-3 text-xl font-semibold text-ink">And many more across health, productivity and lifestyle</h3>
            </BlurIn>
            <Lift delay={120}>
              <ul className="mt-6 flex flex-wrap gap-2">
                {alsoBuilt.map((name) => (
                  <li key={name} className="chip">{name}</li>
                ))}
                <li className="chip !border-dashed text-faint">+10 more</li>
              </ul>
            </Lift>
          </Stage>
        )}
      </div>
    </section>
  );
}
