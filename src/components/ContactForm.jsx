import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm({ destination }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus('sending');
    setError('');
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
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Please try again or email me directly.');
    }
  }

  return (
    <form className="ag-contact-form" onSubmit={submit} noValidate={false}>
      <div className="ag-contact-form-heading">
        <span className="cin-overline">SEND A MESSAGE / 01</span>
        <h3>Tell me what you're <em>thinking.</em></h3>
        <p>Introduce yourself and share your idea. I'll get the message in my inbox once the form is activated.</p>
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
      {status === 'sent' && <p role="status" className="ag-contact-success">Your message was accepted by the form service. Please verify it arrived in my inbox.</p>}
      {status === 'activation' && <div role="alert" className="ag-contact-error">
        <strong>Email activation required.</strong> FormSubmit has sent an activation email to my Gmail account. I must open that email, click <strong>Activate Form</strong>, then test the form again. Your message has not been confirmed as delivered. You can also <a href={'mailto:'+destination}>email me directly</a>.
      </div>}
      {status === 'error' && <p role="alert" className="ag-contact-error">Could not send the message: {error}. You can also <a href={'mailto:'+destination}>email me directly</a>.</p>}
      <p className="ag-contact-note">Messages are handled by FormSubmit and forwarded to my email. Please don't include passwords or sensitive information.</p>
    </form>
  );
}
