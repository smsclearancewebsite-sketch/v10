import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const { language } = useSitePreferences();
  const content = getContent(language);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.website) return;
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
          website: formData.website,
          source: window.location.href,
        }),
      });

      const result = await response.json().catch(() => ({ ok: false }));
      if (!response.ok || !result.ok) throw new Error(result.message || 'Form submission failed');
      setFormData({ name: '', phone: '', email: '', message: '', website: '' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-16 px-[5%] footer-surface">
      <div className="max-w-[640px] mx-auto">
        <div className="text-center mb-9">
          <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">{content.form.label}</span>
          <h2 className="text-[clamp(24px,3.5vw,38px)] font-extrabold text-main">
            {content.form.title} <span className="text-[#C9A84C]">{content.form.highlight}</span>
          </h2>
          <p className="text-muted text-sm mt-2.5">{content.form.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="card-surface border border-[rgba(201,168,76,0.12)] rounded-2xl p-7" noValidate={false}>
          <div className="hidden" aria-hidden="true">
            <label>{content.form.honeypot}</label>
            <input tabIndex={-1} autoComplete="off" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-3.5">
            <InputField label={content.form.nameLabel} placeholder={content.form.namePlaceholder} value={formData.name} onChange={(value) => setFormData({ ...formData, name: value })} required />
            <InputField label={content.form.phoneLabel} placeholder={content.form.phonePlaceholder} type="tel" value={formData.phone} onChange={(value) => setFormData({ ...formData, phone: value })} required />
          </div>

          <InputField label={content.form.emailLabel} placeholder={content.form.emailPlaceholder} type="email" value={formData.email} onChange={(value) => setFormData({ ...formData, email: value })} className="mb-3.5" required />
          <TextAreaField label={content.form.messageLabel} placeholder={content.form.messagePlaceholder} value={formData.message} onChange={(value) => setFormData({ ...formData, message: value })} required />

          {status === 'success' && <StatusMessage type="success" text={content.form.success} />}
          {status === 'error' && <StatusMessage type="error" text={content.form.error} />}

          <button type="submit" disabled={status === 'sending'} className="w-full bg-gradient-to-br from-[#C9A84C] to-[#a07c30] text-[#0a0a0a] border-none rounded-xl py-3.5 font-extrabold cursor-pointer text-sm flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(201,168,76,0.4)] hover:shadow-[0_10px_35px_rgba(201,168,76,0.6)] transition-all disabled:opacity-70 disabled:cursor-not-allowed" style={{ fontFamily: "'Cairo', sans-serif" }}>
            <Send className="w-4 h-4" /> {status === 'sending' ? content.form.sending : content.form.submit}
          </button>
        </form>
      </div>
    </section>
  );
}

interface InputFieldProps { label: string; placeholder: string; type?: string; value: string; onChange: (value: string) => void; required?: boolean; className?: string; }

function InputField({ label, placeholder, type = 'text', value, onChange, required = false, className = '' }: InputFieldProps) {
  return (
    <div className={className}>
      <label className="text-sm font-semibold text-muted block mb-1.5">{label}</label>
      <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} required={required} className="w-full form-field border border-[rgba(201,168,76,0.12)] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#C9A84C] transition-colors" style={{ fontFamily: "'Cairo', sans-serif" }} />
    </div>
  );
}

interface TextAreaFieldProps { label: string; placeholder: string; value: string; onChange: (value: string) => void; required?: boolean; }

function TextAreaField({ label, placeholder, value, onChange, required = false }: TextAreaFieldProps) {
  return (
    <div className="mb-5">
      <label className="text-sm font-semibold text-muted block mb-1.5">{label}</label>
      <textarea placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} required={required} rows={4} className="w-full form-field border border-[rgba(201,168,76,0.12)] rounded-xl px-3.5 py-2.5 text-sm outline-none resize-y focus:border-[#C9A84C] transition-colors" style={{ fontFamily: "'Cairo', sans-serif" }} />
    </div>
  );
}

function StatusMessage({ type, text }: { type: 'success' | 'error'; text: string }) {
  const Icon = type === 'success' ? CheckCircle : AlertCircle;
  const classes = type === 'success' ? 'border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-300' : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300';
  return (
    <div className={`mb-4 rounded-xl border px-4 py-3 text-sm flex items-start gap-2 ${classes}`}>
      <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <span>{text}</span>
    </div>
  );
}
