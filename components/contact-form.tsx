'use client';

import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Field, emailError, fieldA11y, fieldValue, focusInvalidField, guestNameError, type FieldErrors } from '@/components/form-controls';

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const problems: FieldErrors = {
      'contact-name': guestNameError(fieldValue(form, 'contact-name')),
      'contact-email': emailError(fieldValue(form, 'contact-email')),
      'contact-message': fieldValue(form, 'contact-message').length < 10 ? 'Enter a message with at least 10 characters.' : undefined,
    };
    setErrors(problems);
    setSent(false);
    if (focusInvalidField(form, problems)) return;
    form.reset();
    setSent(true);
  }

  return (
    <form className="demo-form" onSubmit={submit} noValidate autoComplete="off">
      <h2>Send a demo enquiry</h2>
      <p className="form-intro">Use sample details. All fields are required.</p>
      {Object.values(errors).some(Boolean) && <p role="alert" className="form-alert">Review the highlighted fields to continue.</p>}
      <div className="form-fields">
        <Field id="contact-name" label="Name" error={errors['contact-name']}>
          <input {...fieldA11y('contact-name', errors)} required maxLength={100} />
        </Field>
        <Field id="contact-email" label="Email address" error={errors['contact-email']}>
          <input {...fieldA11y('contact-email', errors)} type="email" required maxLength={254} />
        </Field>
        <Field id="contact-message" label="Message" error={errors['contact-message']} wide>
          <textarea {...fieldA11y('contact-message', errors)} rows={5} maxLength={1000} required />
        </Field>
      </div>
      <button className="button button-dark" type="submit">Simulate sending <ArrowUpRight size={16} aria-hidden /></button>
      <p className="form-disclosure">This form simulates an enquiry. The site never sends or stores messages.</p>
      <div role="status">{sent && <p className="contact-result"><Check size={18} aria-hidden /> Demo enquiry complete. No message was sent.</p>}</div>
    </form>
  );
}

export function WhatsAppDemo() {
  const [active, setActive] = useState(false);
  return (
    <div className="whatsapp-demo">
      <button type="button" className="button button-dark" aria-expanded={active} aria-controls="whatsapp-example" onClick={() => setActive((value) => !value)}>
        <MessageCircle size={17} aria-hidden /> WhatsApp enquiry demo
      </button>
      <div id="whatsapp-example" hidden={!active} className="whatsapp-example">
        <p className="eyebrow">Sample message</p>
        <p>“Hello Maison Ember, is there a table for two on Saturday evening?”</p>
        <p>No WhatsApp chat was opened or message sent.</p>
      </div>
    </div>
  );
}
