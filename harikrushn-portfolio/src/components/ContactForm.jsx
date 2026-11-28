import { useState } from 'react';

const services = [
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'other', label: 'Other' },
];

const EMPTY = { name: '', email: '', service: '', message: '', company: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please tell me your name.';
  else if (values.name.trim().length > 100) errors.name = 'That name is too long.';

  if (!values.email.trim()) errors.email = 'I need an email to reply to.';
  // Deliberately permissive: the only authority on a valid address is whether
  // mail to it lands, so reject only what is obviously not an address.
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "That doesn't look like an email address.";

  if (!values.service) errors.service = 'Pick what you need built.';

  if (!values.message.trim()) errors.message = 'A sentence or two about the project helps.';
  else if (values.message.trim().length > 4000) errors.message = 'Please keep it under 4000 characters.';

  return errors;
}


export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverError, setServerError] = useState('');

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    setServerError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(
          [data.error || 'Something went wrong. Please email me directly.', data.code]
            .filter(Boolean)
            .join(' ')
        );
        setStatus('error');
        return;
      }
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setServerError('Could not reach the server. Please email me directly.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status">
        <div>
          <p className="display text-2xl text-ink">Thanks — message sent.</p>
          <p className="mt-3 text-muted">
            I&rsquo;ll get back to you at the address you gave, usually within a day or two.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-6 text-sm text-sky underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={set('company')}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-x-5 gap-y-5">
        <div>
          <label htmlFor="name" className="label">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="field"
            placeholder="Your name"
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm text-red-400">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set('email')}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="field"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="label mb-3">What do you need built?</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const checked = values.service === s.value;
            return (
              <label
                key={s.value}
                className={`cursor-pointer px-5 py-2.5 text-sm rounded-xl border transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-sky ${
                  checked
                    ? 'border-sky/60 bg-sky/10 text-ink'
                    : 'border-line text-muted hover:border-sky/40 hover:text-ink'
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.value}
                  checked={checked}
                  onChange={set('service')}
                  className="sr-only"
                  aria-describedby={errors.service ? 'service-error' : undefined}
                />
                {s.label}
              </label>
            );
          })}
        </div>
        {errors.service && (
          <p id="service-error" className="mt-2 text-sm text-red-400">{errors.service}</p>
        )}
      </fieldset>

      <div className="mt-6">
        <label htmlFor="message" className="label">Description</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={set('message')}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="field resize-y"
          placeholder="What are you building, and what do you need from me?"
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-red-400">{errors.message}</p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>

        <p aria-live="polite" className="text-sm">
          {status === 'error' && <span className="text-red-400">{serverError}</span>}
        </p>
      </div>
    </form>
  );
}
