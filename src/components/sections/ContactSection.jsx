import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }
    setErrors({});
    setStatus('success');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const mailtoDraftHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    form.subject || `Hello from ${form.name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Amrin,\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#111113] py-24 text-[#F5F3EE] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2B75B]">
                06 — Contact
              </p>
              <h2 className="font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#F5F3EE] sm:text-5xl">
                {PROFILE.contact.headline}
              </h2>
              <p className="mt-5 font-sans text-base font-light leading-relaxed text-[#B4B4BC]">
                {PROFILE.contact.supporting}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 space-y-3">
                <div className="flex items-center justify-between border border-white/12 bg-[#18181C] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#E2B75B]" />
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="truncate font-sans text-sm text-[#F5F3EE] hover:text-[#E2B75B]"
                    >
                      {PROFILE.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="ml-2 inline-flex shrink-0 items-center gap-1.5 border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D4D4DC] hover:border-[#E2B75B] hover:text-[#E2B75B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-white/12 bg-[#18181C] p-4 transition-colors hover:border-[#E2B75B]/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[#B5A8DF]" />
                      <span className="font-sans text-xs font-medium text-[#F5F3EE]">
                        github.com/AmrinJ
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8E8E98] group-hover:text-[#E2B75B]" />
                  </a>

                  <a
                    href={PROFILE.contact.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-white/12 bg-[#18181C] p-4 transition-colors hover:border-[#E2B75B]/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-[#DFA8A4]" />
                      <span className="font-sans text-xs font-medium text-[#F5F3EE]">
                        Previous Portfolio
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#8E8E98] group-hover:text-[#E2B75B]" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Cohesive Dark Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="border border-white/12 bg-[#18181C] p-8 sm:p-10">
                {status === 'success' ? (
                  <div className="space-y-5 py-4">
                    <h3 className="font-serif text-3xl font-normal text-[#F5F3EE]">
                      Thanks, {form.name}.
                    </h3>
                    <p className="font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                      Click below to open your email app with this message ready to send to{' '}
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="text-[#E2B75B] underline"
                      >
                        {PROFILE.contact.email}
                      </a>
                      .
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={mailtoDraftHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E2B75B] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#111113] transition-colors hover:bg-[#F5F3EE]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm({ name: '', email: '', subject: '', message: '' });
                          setStatus('idle');
                        }}
                        className="rounded-full border border-white/20 px-5 py-3 font-sans text-xs uppercase tracking-[0.14em] text-[#F5F3EE] hover:border-[#E2B75B]"
                      >
                        Write Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {status === 'error' && (
                      <div
                        role="alert"
                        className="flex items-center gap-2.5 border border-[#DFA8A4]/50 bg-[#DFA8A4]/10 px-4 py-3 font-sans text-xs text-[#DFA8A4]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>Please check the highlighted fields below.</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C9CA6]"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your name"
                          className={`mt-1.5 w-full border-b bg-transparent py-2.5 font-sans text-sm text-[#F5F3EE] placeholder:text-[#63636E] focus:outline-none ${
                            errors.name
                              ? 'border-[#DFA8A4]'
                              : 'border-white/20 focus:border-[#E2B75B]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 font-sans text-xs text-[#DFA8A4]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C9CA6]"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@company.com"
                          className={`mt-1.5 w-full border-b bg-transparent py-2.5 font-sans text-sm text-[#F5F3EE] placeholder:text-[#63636E] focus:outline-none ${
                            errors.email
                              ? 'border-[#DFA8A4]'
                              : 'border-white/20 focus:border-[#E2B75B]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 font-sans text-xs text-[#DFA8A4]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C9CA6]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Internship, role, or design collaboration"
                        className="mt-1.5 w-full border-b border-white/20 bg-transparent py-2.5 font-sans text-sm text-[#F5F3EE] placeholder:text-[#63636E] focus:border-[#E2B75B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C9CA6]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Hi Amrin, I'd love to talk about..."
                        className={`mt-1.5 w-full resize-none border-b bg-transparent py-2.5 font-sans text-sm text-[#F5F3EE] placeholder:text-[#63636E] focus:outline-none ${
                          errors.message
                            ? 'border-[#DFA8A4]'
                            : 'border-white/20 focus:border-[#E2B75B]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 font-sans text-xs text-[#DFA8A4]">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#E2B75B] px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#111113] transition-colors hover:bg-[#F5F3EE]"
                      >
                        <span>Let&apos;s Talk</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
