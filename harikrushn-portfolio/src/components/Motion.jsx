import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/*
 * Scroll choreography.
 *
 * Two kinds of motion, deliberately:
 *
 *   1. ENTRANCES — a `Stage` hides its subtree (`.is-armed`), then releases it
 *      when the stage is properly in view. Unlike the previous version these
 *      REPLAY: scroll back up and down and they run again. Hysteresis keeps
 *      that from flickering — a stage plays once it is ~22% up from the bottom
 *      edge, and only re-arms once it is well clear of the viewport.
 *
 *   2. SCRUBS — `useScrollProgress` writes a 0→1 `--p` custom property as an
 *      element crosses the viewport. Because it tracks scroll position rather
 *      than firing once, it reverses when you scroll back. This is what makes
 *      motion feel continuously present instead of incidental.
 *
 * Safety model: the CSS resting state is always the VISIBLE one. Arming is
 * additive and always reversible, so a script that dies after mount leaves
 * every section readable.
 */

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Stage scheduling ───────────────────────────────────────────────────
 *
 * Stages are driven by measured geometry on the shared scroll ticker rather
 * than by IntersectionObserver. IO is not universally dependable — it never
 * fires at all in some embedded and offscreen rendering contexts — and an
 * armed stage is INVISIBLE, so depending on it risks a blank page. Reads are
 * batched inside one rAF tick with no interleaved writes, so measuring every
 * stage per tick costs a single layout pass.
 *
 * Hysteresis: a stage plays once its top passes 78% of the viewport height,
 * and only re-arms once it is a full 30% of a viewport clear of either edge.
 * That gap means ordinary scrolling never resets something being read.
 */

const registry = new WeakMap();
const stages = new Set();

const PLAY_AT = 0.78; // fraction of viewport height the top must pass
const ARM_GAP = 0.3; // viewports of clearance before re-arming

function updateStages(h) {
  for (const node of stages) {
    if (!node.isConnected) continue;
    const entry = registry.get(node);
    if (!entry) continue;

    const r = node.getBoundingClientRect();
    const onStage = r.top < h * PLAY_AT && r.bottom > 0;
    const wellClear = r.bottom < -h * ARM_GAP || r.top > h * (1 + ARM_GAP);

    if (onStage && !entry.playing) {
      entry.playing = true;
      entry.play();
    } else if (wellClear && entry.playing) {
      entry.playing = false;
      entry.arm();
    }
  }
}

/** Plays every registered stage, ignoring geometry. */
function revealAllStages() {
  for (const node of stages) {
    const entry = registry.get(node);
    if (entry && !entry.playing) {
      entry.playing = true;
      entry.play();
    }
  }
}

let detachTicker = null;
let pendingMeasure = 0;

function observe(node, handlers) {
  registry.set(node, { ...handlers, playing: false });
  stages.add(node);

  // One shared ticker subscription no matter how many stages register.
  if (!detachTicker) detachTicker = addScrubber(updateStages);
  // Stages that mount after the first measurement (or after `load` has
  // already fired) would otherwise wait for the first scroll. Measure once
  // on the next frame, batched for everything that mounted together.
  if (!pendingMeasure) {
    pendingMeasure = requestAnimationFrame(() => {
      pendingMeasure = 0;
      const h = viewportHeight();
      if (h === 0) revealAllStages();
      else updateStages(h);
    });
  }

  return () => {
    stages.delete(node);
    registry.delete(node);
    if (stages.size === 0 && detachTicker) {
      detachTicker();
      detachTicker = null;
    }
  };
}

/* ── Shared scroll ticker for scrubbed effects ─────────────────────────── */

const scrubbers = new Set();
let lastRun = 0;
let listening = false;

/*
 * Runs straight from the scroll event rather than deferring to
 * requestAnimationFrame. An rAF latch ("a frame is already pending") deadlocks
 * permanently if that frame is never delivered — which happens whenever the
 * tab is backgrounded at the wrong moment — leaving every scroll-driven effect
 * dead even after the tab comes back. Browsers already coalesce scroll events
 * to roughly one per frame; the timestamp guard covers the rest.
 *
 * Each pass reads every rect first and only then writes custom properties, so
 * it costs one layout pass rather than thrashing.
 */
const viewportHeight = () =>
  window.innerHeight || document.documentElement?.clientHeight || 0;

function runScrubbers() {
  const h = viewportHeight();

  // A zero-height viewport (headless capture, some embedded or offscreen
  // contexts) means nothing can ever measure as "in view". Since an armed
  // stage is invisible, bailing here would render a blank page — so reveal
  // everything instead and skip the scrubbed effects, which need a height.
  if (h === 0) {
    revealAllStages();
    return;
  }

  lastRun = performance.now();
  for (const fn of scrubbers) fn(h);
}

function onScrollTick() {
  if (performance.now() - lastRun < 12) return;
  runScrubbers();
}

function addScrubber(fn) {
  scrubbers.add(fn);
  if (!listening) {
    window.addEventListener('scroll', onScrollTick, { passive: true });
    window.addEventListener('resize', onScrollTick, { passive: true });
    // Layout can settle after mount (fonts, images), so re-measure once things
    // have loaded rather than trusting the very first pass.
    window.addEventListener('load', runScrubbers);
    listening = true;
  }
  runScrubbers();
  return () => {
    scrubbers.delete(fn);
    if (scrubbers.size === 0 && listening) {
      window.removeEventListener('scroll', onScrollTick);
      window.removeEventListener('resize', onScrollTick);
      window.removeEventListener('load', runScrubbers);
      listening = false;
    }
  };
}

/* ── Stage ─────────────────────────────────────────────────────────────── */

export function Stage({ children, className, as: Tag = 'div' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced()) return;
    // Arm before the browser paints, so the hidden state is never seen.
    node.classList.add('is-armed');
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReduced()) {
      node.classList.remove('is-armed');
      return;
    }

    let settle;
    const play = () => {
      clearTimeout(settle);
      node.classList.remove('is-armed');
      // Timers keep firing when frames are throttled, so this guarantees the
      // entrance lands even if the compositor stalls mid-transition. It is
      // cleared on re-arm, so it never blocks a replay.
      settle = setTimeout(() => node.classList.add('is-settled'), 1600);
    };
    const arm = () => {
      clearTimeout(settle);
      node.classList.remove('is-settled');
      node.classList.add('is-armed');
    };

    const stop = observe(node, { play, arm });
    return () => {
      clearTimeout(settle);
      stop();
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ── Text ──────────────────────────────────────────────────────────────── */

/**
 * Splits text into per-word masks so a headline rises word by word. Also
 * publishes `--i` / `--n` so a parent `.sweep` can drive a scrubbed brightness
 * pass across the same words.
 */
export function Words({ text, start = 0, step = 75, className, offset = 0, total }) {
  const words = String(text).split(' ');
  const n = total ?? words.length;

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="word-mask">
            <span
              className="word"
              style={{
                '--word-delay': `${start + i * step}ms`,
                '--i': offset + i,
                '--n': n,
              }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}

/**
 * Scrubbed headline. Words brighten and sharpen one by one as the heading
 * crosses the viewport, and dim again when you scroll back up.
 */
export function Sweep({ children, className, as: Tag = 'h2' }) {
  const ref = useScrollProgress({ from: 0.9, to: 0.4 });
  return (
    <Tag ref={ref} className={`sweep ${className || ''}`}>
      {children}
    </Tag>
  );
}

/* ── Entrance wrappers ─────────────────────────────────────────────────── */

export function BlurIn({ children, delay = 0, className, as: Tag = 'div' }) {
  return (
    <Tag className={`blur-in ${className || ''}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Lift({ children, delay = 0, className, as: Tag = 'div' }) {
  return (
    <Tag className={`lift ${className || ''}`} style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/* ── Scrub hook ────────────────────────────────────────────────────────── */

/**
 * Writes `--p` (0→1) on the element as it travels through the viewport.
 * `from`/`to` are viewport fractions: progress starts when the element's top
 * reaches `from` of the viewport height and completes at `to`.
 */
export function useScrollProgress({ from = 1, to = 0.3 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReduced()) {
      node.style.setProperty('--p', '1');
      return;
    }

    return addScrubber((h) => {
      const startY = h * from;
      const endY = h * to;
      const span = startY - endY;
      if (span <= 0) return;
      const p = (startY - node.getBoundingClientRect().top) / span;
      node.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
    });
  }, [from, to]);

  return ref;
}

/* ── Auto-tilt (touch devices) ────────────────────────────────────────────
 * The project shots tilt/scale on :hover for a mouse. Touch has no hover, so
 * on devices whose primary input can't hover, whichever shot sits nearest
 * the viewport centre gets the same treatment automatically as it scrolls
 * through — via the shared ticker rather than an IntersectionObserver, for
 * the same reliability reasons as everything else in this file.
 */
export function useAutoTiltRow() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced()) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: none)').matches) return;

    const shots = node.querySelectorAll('.shot');
    if (!shots.length) return;

    return addScrubber((h) => {
      const centre = h / 2;
      shots.forEach((shot) => {
        const r = shot.getBoundingClientRect();
        const near = r.top < centre && r.bottom > centre;
        shot.classList.toggle('auto-tilt', near);
      });
    });
  }, []);

  return ref;
}

/* ── Counters ──────────────────────────────────────────────────────────── */

/**
 * Counts from zero up to `value` whenever it scrolls into view — every time,
 * not just the first.
 *
 * The rendered default is the FINAL value; zero is only written from inside a
 * real animation frame, and a timer guarantees the figure lands on its true
 * value. Without that guarantee a throttled tab can freeze the counter on a
 * wrong number, which is worse than showing no animation at all.
 */
export function CountUp({ value, suffix = '', duration = 1600, decimals = 0, className }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced()) return;

    let settleTimer;
    let frame;
    let running = false;

    const settle = () => {
      running = false;
      cancelAnimationFrame(frame);
      setDisplay(value);
    };

    const play = () => {
      if (running) return;
      running = true;
      clearTimeout(settleTimer);

      let startTime = null;
      const tick = (now) => {
        if (!running) return;
        if (startTime === null) {
          startTime = now;
          setDisplay(0); // only ever reached inside a real frame
        }
        const t = Math.min(1, (now - startTime) / duration);
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const f = 10 ** decimals;
        setDisplay(Math.round(eased * value * f) / f);
        if (t < 1) frame = requestAnimationFrame(tick);
        else settle();
      };
      frame = requestAnimationFrame(tick);
      settleTimer = setTimeout(settle, duration + 400);
    };

    // Leaving the viewport resets it, so the next pass counts up again.
    const arm = () => {
      running = false;
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      setDisplay(value);
    };

    const stop = observe(node, { play, arm });
    return () => {
      clearTimeout(settleTimer);
      cancelAnimationFrame(frame);
      stop?.();
    };
  }, [value, duration, decimals]);

  return (
    <span ref={ref} className={className}>
      {decimals ? Number(display).toFixed(decimals) : display}
      {suffix}
    </span>
  );
}

/* ── Header scroll progress ────────────────────────────────────────────── */

export function ScrollProgress({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    return addScrubber(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      node.style.setProperty('--progress', String(p));
    });
  }, []);

  return <span ref={ref} className={`scroll-progress ${className || ''}`} aria-hidden="true" />;
}

/* ── Hero depth ────────────────────────────────────────────────────────── */

export function useHeroDepth() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced()) return;

    return addScrubber((h) => {
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.9)));
      node.style.setProperty('--depth-y', `${-p * 70}px`);
      node.style.setProperty('--depth-blur', `${p * 8}px`);
      node.style.setProperty('--depth-opacity', String(1 - p * 0.92));
    });
  }, []);

  return ref;
}

/**
 * Gentle scroll-linked drift for a block, so something is always in motion
 * while the page moves. Identity at rest.
 */
export function useDrift({ distance = 40 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReduced()) return;

    return addScrubber((h) => {
      const rect = node.getBoundingClientRect();
      const centre = rect.top + rect.height / 2;
      const p = Math.max(-1, Math.min(1, (centre - h / 2) / h));
      node.style.setProperty('--drift-y', `${p * distance}px`);
    });
  }, [distance]);

  return ref;
}
