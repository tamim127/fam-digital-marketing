import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { email, fieldSets, original, serviceNames, serviceSlugs } from './content';

const endpoint = import.meta.env.VITE_LEAD_ENDPOINT?.trim();

export function LeadForm({ variant }: { variant: 'home' | 'contact' }) {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'draft'>('idle');
  const preferred = serviceNames[serviceSlugs.indexOf(params.get('service') ?? '')];
  const keys = ['firstName', 'lastName', 'email', 'phone', variant === 'home' ? 'subject' : 'company', 'message'];
  const autocomplete = ['given-name', 'family-name', 'email', 'tel', variant === 'home' ? 'off' : 'organization'];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const details = Object.fromEntries(keys.map(key => [key, String(data.get(key) ?? '').trim()]));
    const services = data.getAll('services').map(String);
    const referral = data.getAll('referral').map(String);
    if (!endpoint) {
      const body = [
        ...fieldSets[variant].map((field, i) => details[keys[i]] ? field.label.replace(/\*$/, '') + ': ' + details[keys[i]] : ''),
        services.length ? 'PREFERRED SERVICE: ' + services.join(', ') : '',
        referral.length ? 'HOW DID YOU HEAR ABOUT US? ' + referral.join(', ') : '',
      ].filter(Boolean).join('\n');
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(details.subject || 'FAM Digital Marketing inquiry') + '&body=' + encodeURIComponent(body);
      setStatus('draft');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...details, services, referral, source: variant }),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return <form className="lead-form" onSubmit={submit}>
    <div className="form-grid">
      {fieldSets[variant].slice(0, -1).map((field, i) => <label key={keys[i]} className={i === 4 ? 'wide' : ''}>
        {field.label}<input name={keys[i]} type={field.type === 'phone' ? 'tel' : field.type} autoComplete={autocomplete[i]}
          placeholder={field.placeholder} required={field.required} maxLength={160} />
      </label>)}
      {variant === 'contact' && <>
        <fieldset className="wide"><legend>PREFERRED SERVICE</legend><div className="choices">
          {[...serviceNames.slice(0, 5), 'Text Marketing', serviceNames[5]].map(name =>
            <label key={name}><input type="checkbox" name="services" value={name} defaultChecked={name === preferred} />{name}</label>)}
        </div></fieldset>
        <fieldset className="wide"><legend>HOW DID YOU HEAR ABOUT US?</legend><div className="choices">
          {['YouTube', 'Facebook', 'Instagram', 'Other'].map(name =>
            <label key={name}><input type="checkbox" name="referral" value={name} />{name}</label>)}
        </div></fieldset>
      </>}
      <label className="wide">{fieldSets[variant][5].label}<textarea name="message" maxLength={4000} rows={4} placeholder={fieldSets[variant][5].placeholder} /></label>
    </div>
    <div className="form-actions"><button className="button primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'SUBMIT ➨'}</button>
      {(!endpoint || status === 'error') && <a href={original + '/contact'} target="_blank" rel="noreferrer">Open the live contact form <ArrowUpRight size={15} /></a>}
    </div>
    {!endpoint && status === 'idle' && <p className="form-message">Submit opens your email app with your inquiry ready to send.</p>}
    <p role="status" className="form-message">{{
      idle: '', sending: '', sent: 'Thanks. Your inquiry has been sent.',
      error: 'Your inquiry could not be sent. Try again or use the live contact form.',
      draft: 'Send your inquiry from your email app to complete your submission.',
    }[status]}</p>
  </form>;
}
