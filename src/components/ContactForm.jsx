import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm({ destination }) {
  const [status, setStatus] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus('sending');
    try {
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      // Hosted form delivery. The mailbox owner must confirm FormSubmit's activation email.
      const response = await fetch('https://formsubmit.co/ajax/' + destination, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      const message = typeof result.message === 'string' ? result.message : '';
      if (/needs? activation|activate form|activate your form|activation email/i.test(message)) {
        setStatus('activation');
        return;
      }
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(message || 'Submission was not accepted.');
      }
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
      // Keep provider-specific errors out of the public interface.
    }
  }

  return (
    <form className="ag-contact-form" onSubmit={submit} noValidate={false}>
      <div className="ag-contact-form-heading">
        <span className="cin-overline">SEND A MESSAGE / 01</span>
        <h3>Tell me what you're <em>thinking.</em></h3>
        <p>Introduce yourself and share your idea. I'd love to hear from you.</p>
      </div>
      <div className="ag-contact-form-grid">
        <label htmlFor="visitor-name">Your name<span>*</span>
          <input id="visitor-name" name="name" type="text" autoComplete="name" placeholder="What should I call you?" required minLength={2} maxLength={100} />
        </label>
        <label htmlFor="visitor-email">Email address<span>*</span>
          <input id="visitor-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </label>
      </div>
      <label htmlFor="visitor-message">Your message<span>*</span>
        <textarea id="visitor-message" name="message" placeholder="A project idea, opportunity, or just a hello..." required minLength={10} maxLength={3000} rows={5} />
      </label>
      <div className="ag-contact-honeypot" aria-hidden="true">
        <label htmlFor="ag-honey">Leave this empty</label>
        <input id="ag-honey" tabIndex={-1} autoComplete="off" type="text" name="_honey" />
      </div>
      <input type="hidden" name="_subject" value="New message from Abinesh G's portfolio" />
      <input type="hidden" name="_template" value="table" />
      <button type="submit" className="ag-contact-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending message…' : 'Send your message'} <span aria-hidden="true">↗</span>
      </button>
      {status === 'sent' && <p role="status" className="ag-contact-success">Thanks for reaching out! Your message has been submitted.</p>}
      {(status === 'activation' || status === 'error') && <p role="alert" className="ag-contact-error">I couldn't receive your message right now. Please try again later or <a href={'mailto:'+destination}>email me directly</a>.</p>}
    </form>
  );
}
