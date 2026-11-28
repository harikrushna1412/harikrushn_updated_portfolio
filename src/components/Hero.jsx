import { useEffect, useRef, useState } from 'react';
import { LuArrowRight, LuMail, LuPhone, LuMapPin, LuSparkles, LuBriefcase, LuZap } from 'react-icons/lu';
import { SiFlutter, SiDart, SiFirebase } from 'react-icons/si';
import { Stage, BlurIn, Words } from './Motion';
import { profile } from '../data/profile';
import { featured } from '../data/projects';

const photoSpot = featured.find((p) => p.title === 'PhotoSpot');

/* What the typed line cycles through: each is something he has shipped. */
const phrases = [
  'AI trip planners on the OpenAI API',
  'offline-first apps that sync later',
  'live location & geofencing',
  'crash-free store releases',
];

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useTyped(list, { type = 45, erase = 25, hold = 1800 } = {}) {
  const [text, setText] = useState(list[0]);

  useEffect(() => {
    if (reduced()) return;
    let i = 0;
    let n = list[0].length;
    let deleting = true;
    let timer = setTimeout(function step() {
      if (deleting) {
        n -= 1;
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % list.length;
        }
      } else {
        n += 1;
      }
      const current = list[i];
      setText(current.slice(0, Math.max(0, n)));
      let wait = deleting ? erase : type;
      if (!deleting && n >= current.length) {
        deleting = true;
        wait = hold;
      }
      timer = setTimeout(step, wait);
    }, hold);
    return () => clearTimeout(timer);
  }, [list, type, erase, hold]);

  return text;
}

/* Pointer position as CSS vars, eased in one rAF loop (no React renders). */
function usePointerVars() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const target = { x: 0, y: 0, mx: 70, my: 30 };
    const now = { ...target };
    let frame = 0;
    const onMove = (e) => {
      const r = node.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      target.mx = ((e.clientX - r.left) / r.width) * 100;
      target.my = ((e.clientY - r.top) / r.height) * 100;
    };
    const tick = () => {
      frame = requestAnimationFrame(tick);
      let moving = false;
      for (const k of ['x', 'y', 'mx', 'my']) {
        const d = target[k] - now[k];
        if (Math.abs(d) > 0.001) moving = true;
        now[k] += d * 0.08;
      }
      if (!moving) return;
      node.style.setProperty('--px', now.x.toFixed(3));
      node.style.setProperty('--py', now.y.toFixed(3));
      node.style.setProperty('--mx', `${now.mx.toFixed(1)}%`);
      node.style.setProperty('--my', `${now.my.toFixed(1)}%`);
    };
    node.addEventListener('pointermove', onMove);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', onMove);
    };
  }, []);
  return ref;
}

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-[25rem]">
      <span aria-hidden="true" className="portrait-glow" />
      <div className="portrait">
        <div className="portrait-inner aspect-[4/5]">
          <img
            src={profile.portrait}
            alt={`${profile.name}, ${profile.role}`}
            width="880"
            height="1100"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-x-0 bottom-0 z-[1] p-4 sm:p-5">
            <p className="text-[0.95rem] sm:text-base font-semibold text-white">{profile.name}</p>
            <p className="mt-0.5 text-xs sm:text-[0.8rem] text-white/75">
              {profile.role} · {profile.company}
            </p>
          </div>
        </div>
      </div>

      {/* Floating proof points: each one is a fact from the resume. */}
      <div className="float-badge glass -left-4 sm:-left-12 top-8 sm:top-10" style={{ '--bob': '0s' }}>
        <div className="flex items-center gap-2.5">
          {photoSpot?.logo && (
            <img src={photoSpot.logo} alt="" width="32" height="32" className="w-8 h-8 rounded-lg" />
          )}
          <div className="leading-tight">
            <p className="mono text-[0.62rem] uppercase tracking-wider text-faint">PhotoSpot</p>
            <p className="text-[0.8rem] font-semibold text-ink">100% crash-free</p>
          </div>
        </div>
      </div>

      <div className="float-badge glass -right-3 sm:-right-14 top-[58%] sm:top-[42%] max-w-[11.5rem]" style={{ '--bob': '-2s' }}>
        <div className="flex items-start gap-2">
          <LuSparkles className="mt-0.5 shrink-0 text-violet" aria-hidden="true" />
          <div className="leading-tight">
            <p className="text-[0.8rem] font-semibold text-ink">AI Trip Planner</p>
            <p className="mt-0.5 text-[0.7rem] text-muted">OpenAI API, live in production</p>
          </div>
        </div>
      </div>

      <div className="float-badge glass -left-3 sm:-left-10 bottom-24 hidden sm:block" style={{ '--bob': '-4s' }}>
        <p className="display text-2xl text-aurora leading-none">25+</p>
        <p className="mt-1 text-[0.7rem] text-muted">apps shipped · Android, iOS, Web</p>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = usePointerVars();
  const typed = useTyped(phrases);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-24 md:pt-32 pb-16 md:pb-24">
      {/* Background: grid, drifting aurora, pointer spotlight */}
      <div aria-hidden="true" className="bg-grid" />
      <div aria-hidden="true" className="blob w-[34rem] h-[34rem] -top-40 -left-40 bg-teal/25" />
      <div aria-hidden="true" className="blob w-[30rem] h-[30rem] top-10 -right-32 bg-violet/25" style={{ animationDelay: '-6s' }} />
      <div aria-hidden="true" className="hero-spot" />

      <div className="container-x relative grid lg:grid-cols-[1.08fr_0.92fr] gap-14 lg:gap-10 items-center [&>*]:min-w-0">
        {/* Photo first on phones, so it's the first thing anyone sees */}
        <Stage className="order-1 lg:order-2 pt-4 lg:pt-0">
          <BlurIn delay={150}>
            <Portrait />
          </BlurIn>
        </Stage>

        <Stage className="order-2 lg:order-1">
          <BlurIn>
            <span className="pill-status">
              <span className="ping" aria-hidden="true" />
              Open to senior Flutter roles · <strong className="font-semibold text-ok">{profile.availability}</strong>
            </span>
          </BlurIn>

          <BlurIn delay={120} as="p" className="mt-7 mono text-sm text-faint">
            {'// hello world, I’m'}
          </BlurIn>

          <h1 className="mt-3 display text-[clamp(2.9rem,8.4vw,5.9rem)] text-ink">
            <span className="block">
              <Words text={profile.first} start={160} />
            </span>
            <BlurIn as="span" delay={380} className="block">
              <span className="serif-i text-aurora text-[1.08em] leading-[0.95]">{profile.last}</span>
            </BlurIn>
          </h1>

          <BlurIn delay={520} className="mt-6">
            <p className="text-xl md:text-2xl font-semibold text-ink">
              {profile.role} <span className="text-faint font-normal">&</span>{' '}
              <span className="text-aurora">AI app builder</span>
            </p>
            <p className="mt-2 mono text-sm md:text-[0.95rem] text-muted min-h-[1.6em]" aria-label={`I build ${phrases.join(', ')}`}>
              <span aria-hidden="true">
                <span className="text-sky">›</span> I build {typed}
                <span className="caret" />
              </span>
            </p>
          </BlurIn>

          <BlurIn delay={640} as="p" className="mt-6 max-w-xl text-base md:text-lg text-muted leading-relaxed">
            5+ years architecting Flutter apps for Android, iOS and the web from one
            codebase. 25+ apps shipped, OpenAI features running in production, and a
            100% crash-free record on PhotoSpot.
          </BlurIn>

          <BlurIn delay={740} className="mt-6 flex flex-wrap gap-2">
            <span className="chip"><SiFlutter className="text-sky" aria-hidden="true" /> Flutter</span>
            <span className="chip"><SiDart className="text-teal" aria-hidden="true" /> Dart</span>
            <span className="chip"><SiFirebase className="text-amber" aria-hidden="true" /> Firebase</span>
            <span className="chip"><LuSparkles className="text-violet" aria-hidden="true" /> OpenAI API</span>
          </BlurIn>

          <BlurIn delay={840} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View my work <LuArrowRight className="nudge" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">Let&rsquo;s talk</a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost btn-icon" aria-label={`Email ${profile.email}`} title={profile.email}>
              <LuMail aria-hidden="true" />
            </a>
            <a href={profile.phoneHref} className="btn btn-ghost btn-icon" aria-label={`Call ${profile.phone}`} title={profile.phone}>
              <LuPhone aria-hidden="true" />
            </a>
          </BlurIn>

          <BlurIn delay={940} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 items-center text-sm text-faint">
            <span className="inline-flex items-center gap-1.5"><LuMapPin aria-hidden="true" /> {profile.location}</span>
            <span className="inline-flex items-center gap-1.5"><LuBriefcase aria-hidden="true" /> {profile.company}</span>
            <span className="avail-badge"><LuZap aria-hidden="true" /> {profile.availability}, no notice period</span>
          </BlurIn>
        </Stage>
      </div>
    </section>
  );
}
