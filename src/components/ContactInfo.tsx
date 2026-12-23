import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE } from '../data/siteData';
import Eyebrow from './ui/Eyebrow';

interface ContactInfoProps {
  onShowToast: (message: string) => void;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy copy
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export { copyText };

export default function ContactInfo({ onShowToast }: ContactInfoProps) {
  const handleCopyEmail = async () => {
    const ok = await copyText(SITE.email);
    onShowToast(ok ? `Email address copied: ${SITE.email}` : `Copy manually: ${SITE.email}`);
  };

  return (
    <div>
      <Eyebrow dark>Let's Talk About Your Site</Eyebrow>
      <h2 className="mb-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.1]">
        Let's ground your next project in solid evidence.
      </h2>
      <p className="mb-8 max-w-[46ch] text-base leading-relaxed text-slate-200/85 sm:text-lg">
        Tell us where your site is and what you need to achieve. We will review your brief and come back with a
        clear technical scope and quotation.
      </p>

      <div className="grid gap-4">
        <a
          href={`mailto:${SITE.email}`}
          className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-5 transition hover:border-brandgreen-300/35 hover:bg-white/10"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brandblue-600/25 text-brandgreen-300">
            <Mail className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <small className="mb-0.5 block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-blue-200">
              Email Us
            </small>
            <strong className="block break-words text-base font-semibold text-white">{SITE.email}</strong>
          </span>
        </a>

        <a
          href={SITE.phoneHref}
          className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-5 transition hover:border-brandgreen-300/35 hover:bg-white/10"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brandblue-600/25 text-brandgreen-300">
            <Phone className="h-5 w-5" />
          </span>
          <span>
            <small className="mb-0.5 block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-blue-200">
              Call Us
            </small>
            <strong className="block text-base font-semibold text-white">{SITE.phone}</strong>
          </span>
        </a>

        <div className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brandblue-600/25 text-brandgreen-300">
            <MapPin className="h-5 w-5" />
          </span>
          <span>
            <small className="mb-0.5 block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-blue-200">
              Office Address
            </small>
            <strong className="block text-base font-semibold leading-snug text-white">{SITE.address}</strong>
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-brandgreen-300 hover:text-white"
        >
          Copy email address
        </button>
        <span className="rounded-xl border border-brandgreen-300/40 bg-brandgreen-500/20 px-3 py-1.5 font-heading text-xs font-bold text-emerald-200">
          {SITE.registration}
        </span>
      </div>
    </div>
  );
}
