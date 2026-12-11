import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SectionHeader } from '../common/SectionHeader';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Enter your name (min 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Enter a short subject.';
    if (message.trim().length < 10)
      next.message = 'Enter a message (min 10 characters).';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitState('sending');
    setStatusMessage('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: `[Portfolio] ${subject.trim()}`,
          message: message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = (await res.json()) as { success?: string | boolean; message?: string };
      if (!res.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Unable to send email right now.');
      }

      setSubmitState('sent');
      setStatusMessage(
        data.message ||
          `Your message has been dispatched directly to ${PROFILE.email}.`
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSubmitState('error');
      setStatusMessage(
        err instanceof Error
          ? err.message
          : `Could not reach mail relay. Please email ${PROFILE.email} directly.`
      );
    }
  };

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="relative border-t border-line bg-void py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's build something meaningful."
          description="Send a message directly below — delivered straight to syedabdullah.h34@gmail.com."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-violet">
                Direct Channels
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-void p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-cyan" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase text-muted">Email</div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-ink hover:text-cyan"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyDirectEmail()}
                    aria-label="Copy email address"
                    className="rounded-lg border border-line bg-surface p-2 text-muted transition-colors hover:text-ink"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-cyan" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-3 rounded-xl border border-line bg-void p-4 transition-colors hover:border-violet/60"
                >
                  <Phone className="h-4 w-4 shrink-0 text-violet" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-muted">Phone</div>
                    <div className="text-sm font-medium text-ink">{PROFILE.phone}</div>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-line bg-void px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-cyan/60"
                  >
                    <Linkedin className="h-4 w-4 text-cyan" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-line bg-void px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-violet/60"
                  >
                    <Github className="h-4 w-4 text-violet" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan/50 bg-cyan/10 px-4 py-3 text-sm font-semibold text-cyan transition-colors hover:bg-cyan/20"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Direct In-Site Email Form */}
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-violet focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-violet focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block font-mono text-xs text-muted">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role inquiry or collaboration"
                  className="mt-1.5 w-full rounded-xl border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-violet focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="mt-1.5 w-full rounded-xl border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-violet focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'sending'}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet px-5 py-3 text-sm font-semibold text-void transition-all hover:bg-violet/90 disabled:opacity-60"
                >
                  {submitState === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <span className="font-mono text-[11px] text-muted">
                  Recipient: {PROFILE.email}
                </span>
              </div>

              {submitState === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-cyan/50 bg-cyan/10 p-4 text-xs text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <div>
                    <div className="font-semibold text-cyan">Message Sent</div>
                    <p className="mt-0.5 text-muted">{statusMessage}</p>
                  </div>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-ink"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <div>
                    <div className="font-semibold text-rose-300">Delivery Failed</div>
                    <p className="mt-0.5 text-muted">{statusMessage}</p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
