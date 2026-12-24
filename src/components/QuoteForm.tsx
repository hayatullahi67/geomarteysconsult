import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Mail, Send } from 'lucide-react';
import { SERVICE_OPTIONS, SITE } from '../data/siteData';
import { copyText } from './ContactInfo';
import { buttonStyles } from './ui/buttonStyles';

interface QuoteFormProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
  onShowToast: (message: string) => void;
}

interface FormFields {
  name: string;
  org: string;
  email: string;
  phone: string;
  location: string;
  details: string;
}

const INITIAL_FIELDS: FormFields = {
  name: '',
  org: '',
  email: '',
  phone: '',
  location: '',
  details: '',
};

const INPUT_CLASS =
  'w-full rounded-xl border-[1.5px] border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 transition placeholder:text-slate-400 focus:border-brandblue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brandblue-600/10';
const LABEL_CLASS = 'mb-2 block text-xs font-semibold text-navy-900 sm:text-[0.84rem]';

export default function QuoteForm({ selectedService, onServiceChange, onShowToast }: QuoteFormProps) {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [brief, setBrief] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [honey, setHoney] = useState('');

  const updateField = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const name = fields.name.trim();
    const email = fields.email.trim();
    const details = fields.details.trim();

    if (!name || !email || !details) {
      setStatus({
        type: 'err',
        text: 'Please fill in your name, email address and project details so we can prepare your quote.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'err', text: 'Please enter a valid email address (for example, name@company.com).' });
      document.getElementById('f-email')?.focus();
      return;
    }

    const location = fields.location.trim() || 'To be discussed';
    const subject = `Quote Request: ${selectedService}${fields.location.trim() ? ` — ${fields.location.trim()}` : ''}`;
    const body =
      `Dear Geomatey's Consults Team,\n\nI would like to request a scope and quotation for a project.\n\n` +
      `Name: ${name}\n` +
      `Organisation: ${fields.org.trim() || 'N/A'}\n` +
      `Email: ${email}\n` +
      `Phone: ${fields.phone.trim() || 'N/A'}\n` +
      `Service Required: ${selectedService}\n` +
      `Project Location: ${location}\n\n` +
      `Project Details:\n${details}\n\nKind regards.`;

    setBrief(`To: ${SITE.email}\nSubject: ${subject}\n\n${body}`);

    if (honey) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus({
        type: 'err',
        text: `Direct sending is not connected yet. Add VITE_WEB3FORMS_ACCESS_KEY to the .env file and restart, or use "Send via your email app" below to send straight from your own inbox.`,
      });
      return;
    }

    setStatus(null);
    setIsSending(true);

    let timeoutId: number | undefined;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = window.setTimeout(() => reject(new Error('Request timed out after 20 seconds')), 20000);
    });

    try {
      const response = await Promise.race([
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            to: SITE.email,
            subject,
            from_name: name,
            name,
            email,
            replyto: email,
            botcheck: honey,
            phone: fields.phone.trim() || 'N/A',
            organisation: fields.org.trim() || 'N/A',
            service: selectedService,
            location,
            message: body,
          }),
        }),
        timeoutPromise,
      ]);

      const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Submission was rejected by the mail service');
      }

      setStatus({
        type: 'ok',
        text: `Thank you, ${name}! Your quote request has been sent to  izeze.ovie@fupre.edu.ng. When our team replies, it will go straight to ${email}.`,
      });
      setFields(INITIAL_FIELDS);
      onShowToast('Quote request sent successfully');
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      setStatus({
        type: 'err',
        text: `Sorry, your request could not be sent right now. Please try again, use "Send via your email app", or copy the project brief below.${reason ? ` (${reason})` : ''}`,
      });
    } finally {
      if (timeoutId) window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const handleSendViaMailApp = () => {
    const name = fields.name.trim();
    const email = fields.email.trim();
    const details = fields.details.trim();

    if (!name || !email || !details) {
      setStatus({
        type: 'err',
        text: 'Please fill in your name, email address and project details first, then click "Send via your email app".',
      });
      return;
    }

    const location = fields.location.trim() || 'To be discussed';
    const subject = `Quote Request: ${selectedService}${fields.location.trim() ? ` — ${fields.location.trim()}` : ''}`;
    const body =
      `Dear Geomatey's Consults Team,\n\nI would like to request a scope and quotation for a project.\n\n` +
      `Name: ${name}\n` +
      `Organisation: ${fields.org.trim() || 'N/A'}\n` +
      `Email: ${email}\n` +
      `Phone: ${fields.phone.trim() || 'N/A'}\n` +
      `Service Required: ${selectedService}\n` +
      `Project Location: ${location}\n\n` +
      `Project Details:\n${details}\n\nKind regards.`;

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({
      type: 'ok',
      text: `Your email app has been opened with the message pre-filled — just press Send to deliver it directly from your own email address (${email}).`,
    });
  };

  const handleCopyBrief = async () => {
    if (!brief) return;
    const ok = await copyText(brief);
    onShowToast(ok ? `Project brief copied — paste into an email to ${SITE.email}` : 'Unable to copy automatically');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="relative overflow-hidden rounded-[36px] bg-white p-6 text-navy-900 shadow-deep sm:p-10">
      <h3 className="mb-1.5 font-heading text-2xl font-bold tracking-tight">Request a Scope &amp; Quote</h3>
      <p className="mb-6 text-sm text-slate-600">Fill in the brief below — we'll send it directly to our team.</p>

      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-name" className={LABEL_CLASS}>Full Name *</label>
            <input
              id="f-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={fields.name}
              onChange={updateField}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="f-org" className={LABEL_CLASS}>Organisation</label>
            <input
              id="f-org"
              name="org"
              type="text"
              autoComplete="organization"
              placeholder="Company or agency (optional)"
              value={fields.org}
              onChange={updateField}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-email" className={LABEL_CLASS}>Email Address *</label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={fields.email}
              onChange={updateField}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="f-phone" className={LABEL_CLASS}>Phone Number</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+234 ..."
              value={fields.phone}
              onChange={updateField}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-service" className={LABEL_CLASS}>Service Needed</label>
            <select
              id="f-service"
              name="service"
              value={selectedService}
              onChange={(e) => onServiceChange(e.target.value)}
              className={INPUT_CLASS}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === 'Multiple / Not sure yet' ? 'Multiple Services / Not sure yet' : option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-location" className={LABEL_CLASS}>Project Location</label>
            <input
              id="f-location"
              name="location"
              type="text"
              placeholder="Town / LGA / State"
              value={fields.location}
              onChange={updateField}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="f-details" className={LABEL_CLASS}>Project Details *</label>
          <textarea
            id="f-details"
            name="details"
            placeholder="Briefly describe your project, site conditions and timeline..."
            value={fields.details}
            onChange={updateField}
            className={`${INPUT_CLASS} min-h-[120px] resize-y`}
          />
        </div>

        <input
          type="text"
          value={honey}
          onChange={(e) => setHoney(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-xs font-medium leading-relaxed sm:text-sm ${
              status.type === 'ok'
                ? 'border-brandgreen-500/25 bg-brandgreen-500/10 text-brandgreen-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {status.text}
          </div>
        )}

        <button type="submit" disabled={isSending} className={`${buttonStyles('primary')} w-full disabled:cursor-not-allowed disabled:opacity-70`}>
          {isSending ? (
            <>
              Sending Request…
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            </>
          ) : (
            <>
              Send Quote Request
              <Send className="h-4 w-4" />
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleSendViaMailApp}
          disabled={isSending}
          className={`${buttonStyles('outline')} w-full disabled:cursor-not-allowed disabled:opacity-70`}
        >
          Send via your email app
          <Mail className="h-4 w-4" />
        </button>

        <p className="text-center text-xs leading-relaxed text-slate-500">
          Sent directly to <strong>{SITE.email}</strong> — no email app required.
        </p>

        {brief && (
          <button
            type="button"
            onClick={handleCopyBrief}
            className="justify-self-center rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-brandblue-700 transition hover:border-brandblue-600"
          >
            Copy project brief
          </button>
        )}
      </div>
    </form>
  );
}
