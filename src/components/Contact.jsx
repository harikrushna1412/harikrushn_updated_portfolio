import { useState } from 'react';
import { LuMail, LuPhone, LuCopy, LuCheck, LuMapPin } from 'react-icons/lu';
import { Stage, BlurIn, Lift } from './Motion';
import ContactForm from './ContactForm';
import { profile } from '../data/profile';

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-line bg-paper/60 p-1.5 pl-4">
      <span className="mono text-sm text-ink-soft truncate">{profile.email}</span>
      <button type="button" onClick={copy} className="btn btn-ghost btn-sm !h-8 !px-3 !text-xs shrink-0" aria-live="polite">
        {copied ? <LuCheck className="text-ok" aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Stage className="contact-card px-5 py-12 sm:px-10 md:px-14 md:py-16">
          <div className="text-center max-w-2xl mx-auto">
            <BlurIn>
              <span className="kicker justify-center">
                <b>07</b>
                <i aria-hidden="true" />
                contact
              </span>
            </BlurIn>
            <BlurIn delay={120} as="h2" className="section-title mt-5">
              Have an app to build?
              <span className="block text-aurora">Let&rsquo;s ship it together.</span>
            </BlurIn>
            <BlurIn delay={240} as="p" className="section-lead mt-5 mx-auto">
              Open to senior Flutter roles and AI-driven app projects, and{' '}
              <strong className="text-ok font-semibold">available to join immediately</strong>. Tell me what
              you&rsquo;re building and I&rsquo;ll get back to you.
            </BlurIn>
            <BlurIn delay={340} className="mt-8 flex flex-col items-center gap-4">
              <CopyEmail />
              <div className="flex flex-wrap justify-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <LuMail aria-hidden="true" /> Send an email
                </a>
                <a href={profile.phoneHref} className="btn btn-ghost">
                  <LuPhone aria-hidden="true" /> {profile.phone}
                </a>
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm text-faint">
                <LuMapPin aria-hidden="true" /> {profile.location}
              </p>
            </BlurIn>
          </div>

          <Lift delay={200} className="mt-12 md:mt-14 mx-auto max-w-3xl rounded-2xl border border-line bg-paper/50 p-5 sm:p-8">
            <h3 className="text-lg font-semibold text-ink">Or send a message</h3>
            <p className="mt-1 text-sm text-muted">It goes straight to my inbox.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Lift>
        </Stage>
      </div>
    </section>
  );
}
