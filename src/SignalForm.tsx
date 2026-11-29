import { useEffect, useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY?.trim();
const stages = ['ESTABLISHING CONNECTION…', 'ENCODING MESSAGE…', 'TRANSMITTING SIGNAL…'];

type Captcha = {
  render(el: HTMLElement, options: {sitekey: string}): number;
  getResponse(id: number): string;
  reset(id: number): void;
};
declare global { interface Window { grecaptcha?: Captcha } }

export function SignalForm() {
  const [state, setState] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  const [detail, setDetail] = useState('');
  const [stage, setStage] = useState(0);
  const pending = useRef(false);
  const captcha = useRef<HTMLDivElement>(null);
  const widget = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!siteKey) return;
    function render() {
      if (captcha.current && window.grecaptcha && widget.current === undefined) {
        widget.current = window.grecaptcha.render(captcha.current, {sitekey: siteKey});
      }
    }
    if (window.grecaptcha?.render) { render(); return; }
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
    script.async = true;
    script.onload = render;
    document.head.appendChild(script);
    return () => { script.onload = null; script.remove(); };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const read = (key: string) => String(fields.get(key) || '').trim();
    for (const key of ['name', 'email', 'subject', 'message']) {
      const control = form.elements.namedItem(key) as HTMLInputElement;
      if (!read(key) || read(key).length > control.maxLength) {
        control.setCustomValidity('Please enter a value within the field length limit.');
        control.reportValidity();
        return;
      }
    }
    function fail(reason: string) { setDetail(reason); setState('error'); }
    if (read('_gotcha')) return fail('Submission blocked.');
    if (!service || !template || !publicKey) return fail('Email delivery is awaiting configuration.');
    const token = widget.current === undefined ? '' : window.grecaptcha?.getResponse(widget.current);
    if (siteKey && !token) return fail('Please complete the CAPTCHA before sending.');
    pending.current = true;
    setState('sending'); setStage(0);
    const timer = window.setInterval(() => setStage(s => Math.min(s + 1, stages.length - 1)), 650);
    try {
      await emailjs.send(service, template, {
        name: read('name'), email: read('email'), title: read('subject'),
        message: read('message'), time: new Date().toLocaleString(),
        ...(token ? {'g-recaptcha-response': token} : {})
      }, {publicKey, limitRate: {id: 'portfolio-contact', throttle: 10000}});
      form.reset(); setState('sent');
    } catch (error) {
      const status = (error as {status?: number})?.status;
      fail(status === 429 ? 'Sending limit reached. Please wait before retrying.' :
        status === 402 ? 'The email service quota is exhausted.' :
        status === 400 || status === 403 || status === 404 ? 'The email service rejected the configuration or verification.' :
        'Check your connection before retrying.');
    } finally {
      window.clearInterval(timer); pending.current = false;
      if (widget.current !== undefined) window.grecaptcha?.reset(widget.current);
    }
  }

  return <form className="sig-form" onSubmit={submit} data-state={state} onInput={e => {
    const input = e.target as HTMLInputElement;
    input.setCustomValidity?.('');
    if (!pending.current) setState('idle');
  }}>
    <h3>Send a Signal</h3><p>Have an idea, opportunity, or question? I'd love to hear from you.</p>
    <fieldset disabled={state === 'sending'}>
      <label>Full Name<input name="name" required autoComplete="name" maxLength={120}/></label>
      <label>Email Address<input name="email" required type="email" autoComplete="email" maxLength={254}/></label>
      <label>Subject<input name="subject" required maxLength={150} list="signal-subjects"/></label>
      <datalist id="signal-subjects">{['Job Opportunity','Project Collaboration','Professional Networking','Technical Discussion','General Inquiry'].map(s => <option key={s}>{s}</option>)}</datalist>
      <label>Message<textarea name="message" required rows={4} maxLength={5000}/></label>
      <input name="_gotcha" type="text" hidden tabIndex={-1} autoComplete="off"/>
    </fieldset>
    {siteKey && <div ref={captcha}/>}
    <button type="submit" disabled={state === 'sending'} onPointerMove={e => {
      if (e.pointerType !== 'mouse') return;
      const bounds = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--pull', ((e.clientX-bounds.left)/bounds.width-.5)*8+'px');
    }} onPointerLeave={e => e.currentTarget.style.removeProperty('--pull')}>
      {state === 'sending' ? stages[stage] : 'SEND TRANSMISSION ↗'}
    </button>
    <div role="status" aria-live="polite">
      {state === 'sending' && <small>{stages[stage]}</small>}
      {state === 'sent' && <p className="sig-success"><strong>✓ TRANSMISSION SUCCESSFUL</strong><br/>Your message has been delivered to the communication system. Thank you for connecting with me!</p>}
      {state === 'error' && <p><strong>TRANSMISSION INTERRUPTED</strong><br/>Your message could not be sent. Please try again or contact me directly through email. {detail}</p>}
    </div>
  </form>;
}
