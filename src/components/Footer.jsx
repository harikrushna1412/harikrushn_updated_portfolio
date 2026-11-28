import { LuArrowUp } from 'react-icons/lu';
import { profile, navLinks } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-line-soft">
      <div className="container-x py-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex items-center gap-3">
          <img src={profile.avatar} alt="" width="40" height="40" loading="lazy" className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10" />
          <div>
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="text-xs text-faint">{profile.role} · {profile.location}</p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-muted hover:text-ink transition-colors">{l.name}</a>
          ))}
        </nav>

        <div className="md:col-span-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-line-soft">
          <p className="mono text-xs text-faint">
            <span className="text-sky">&lt;/&gt;</span> &copy; {new Date().getFullYear()} {profile.name} · Built with React, Vite & Tailwind
          </p>
          <div className="flex items-center gap-5 text-sm">
            <a href={`mailto:${profile.email}`} className="text-muted hover:text-ink transition-colors">Email</a>
            <a href={profile.phoneHref} className="text-muted hover:text-ink transition-colors">Phone</a>
            <a href="#home" className="inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors">
              Back to top <LuArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
