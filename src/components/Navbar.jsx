import { useEffect, useState } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { ScrollProgress } from './Motion';
import { navLinks, profile } from '../data/profile';

const ids = ['home', ...navLinks.map((l) => l.href.slice(1))];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // The active section is the last one whose top has passed 35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav-shell fixed inset-x-0 top-0 z-50 ${scrolled || open ? 'is-scrolled' : ''}`}>
      <ScrollProgress />
      <nav className="container-x flex h-16 md:h-[4.5rem] items-center justify-between gap-4" aria-label="Main">
        <a href="#home" className="flex items-center gap-3 min-w-0" aria-label={`${profile.name}, back to top`}>
          <span className="relative shrink-0">
            <img
              src={profile.avatar}
              alt=""
              width="36"
              height="36"
              className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/10"
            />
            <span aria-hidden="true" className="absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 rounded-full bg-ok ring-2 ring-paper" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[0.95rem] font-semibold text-ink truncate">{profile.first} Moradiya</span>
            <span className="block mono text-[0.68rem] text-faint truncate">flutter · ai · mobile</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`nav-link ${active === l.href.slice(1) ? 'is-active' : ''}`}
                aria-current={active === l.href.slice(1) ? 'true' : undefined}
              >
                <span>0{i + 1}.</span>
                {l.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Hire me <LuArrowUpRight className="nudge-up" aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`lg:hidden btn btn-ghost btn-sm w-10 px-0 ${open ? 'menu-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle" aria-hidden="true">
              <span className="menu-toggle-line" />
              <span className="menu-toggle-line" />
              <span className="menu-toggle-line" />
            </span>
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-panel lg:hidden ${open ? 'is-open' : ''}`}>
        <div>
          <ul className="container-x pb-5 pt-1 grid gap-1">
            {navLinks.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={`nav-link block py-3 text-base ${active === l.href.slice(1) ? 'is-active' : ''}`}
                >
                  <span>0{i + 1}.</span>
                  {l.name}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href="#contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Hire me <LuArrowUpRight aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
