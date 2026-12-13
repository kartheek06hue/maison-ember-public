'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { Field, emailError, fieldA11y, fieldValue, focusInvalidField, guestNameError, type FieldErrors } from '@/components/form-controls';
import { allowedTimes, formatDate, formatTime, partySizes, restaurantClock, validateDate } from '@/lib/reservations';

const minuteMs = 60_000;
const getClockMinute = () => Math.floor(Date.now() / minuteMs);
const getServerClockMinute = () => null;

function subscribeToClock(notify: () => void) {
  let timer: number | undefined;

  function refresh() {
    window.clearTimeout(timer);
    timer = window.setTimeout(refresh, minuteMs - (Date.now() % minuteMs));
    notify();
  }

  refresh();
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('focus', refresh);
  window.addEventListener('pageshow', refresh);

  return () => {
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', refresh);
    window.removeEventListener('focus', refresh);
    window.removeEventListener('pageshow', refresh);
  };
}

export function ReservationForm() {
  const [submissionErrors, setErrors] = useState<FieldErrors>({});
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const result = useRef<HTMLHeadingElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const clockMinute = useSyncExternalStore<number | null>(subscribeToClock, getClockMinute, getServerClockMinute);
  const clock = clockMinute === null ? null : restaurantClock(new Date(clockMinute * minuteMs));
  const dateError = date && clock ? validateDate(date, clock) : submissionErrors['booking-date'];
  const errors: FieldErrors = {
    ...submissionErrors,
    'booking-date': dateError,
    'booking-time': dateError ? undefined : submissionErrors['booking-time'],
  };
  const times = clock && !dateError ? allowedTimes(date, clock) : [];
  const selectedTime = times.some((slot) => slot === time) ? time : '';

  useEffect(() => {
    if (confirmation) result.current?.focus();
  }, [confirmation]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const phone = fieldValue(form, 'booking-phone');
    const digits = phone.replace(/\D/g, '');
    const party = Number(fieldValue(form, 'booking-party'));
    const now = restaurantClock();
    const currentDateError = validateDate(date, now);
    const validTime = allowedTimes(date, now).some((slot) => slot === time);
    const problems: FieldErrors = {
      'booking-name': guestNameError(fieldValue(form, 'booking-name')),
      'booking-email': emailError(fieldValue(form, 'booking-email')),
      'booking-phone': /^\+?[\d\s().-]+$/.test(phone) && digits.length >= 8 && digits.length <= 15 ? undefined : 'Enter a phone number with 8 to 15 digits.',
      'booking-date': currentDateError,
      'booking-time': !currentDateError && !validTime ? 'Choose an available dinner time.' : undefined,
      'booking-party': partySizes.some((size) => size === party) ? undefined : 'Choose your party size.',
    };
    setErrors(problems);
    if (focusInvalidField(form, problems)) return;

    setConfirmation(`Party of ${party} · ${formatDate(date)} · ${formatTime(time)} IST`);
    form.reset();
    setDate('');
    setTime('');
  }

  if (confirmation) {
    return (
      <div className="form-result">
        <Check size={30} aria-hidden />
        <h2 tabIndex={-1} ref={result}>Demo reservation complete</h2>
        <p>{confirmation}</p>
        <p>No actual reservation was created. Your details were never sent or saved.</p>
        <button type="button" className="button button-dark" onClick={() => {
          setConfirmation('');
          requestAnimationFrame(() => firstField.current?.focus());
        }}>Try another reservation</button>
      </div>
    );
  }

  return (
    <form className="demo-form" onSubmit={submit} noValidate autoComplete="off">
      <h2>Reservation details</h2>
      <p className="form-intro">Use sample details to try the form. All fields are required except special requests.</p>
      {Object.values(errors).some(Boolean) && <p role="alert" className="form-alert">Review the highlighted fields to continue.</p>}
      <div className="form-fields">
        <Field id="booking-name" label="Guest name" error={errors['booking-name']}>
          <input ref={firstField} {...fieldA11y('booking-name', errors)} required maxLength={100} />
        </Field>
        <Field id="booking-email" label="Email address" error={errors['booking-email']}>
          <input {...fieldA11y('booking-email', errors)} type="email" required maxLength={254} />
        </Field>
        <Field id="booking-phone" label="Phone number" error={errors['booking-phone']}>
          <input {...fieldA11y('booking-phone', errors)} type="tel" required maxLength={28} />
        </Field>
        <Field id="booking-party" label="Party size" error={errors['booking-party']}>
          <select {...fieldA11y('booking-party', errors)} required defaultValue="">
            <option value="" disabled>Select guests</option>
            {partySizes.map((size) => <option key={size} value={size}>{size} {size === 1 ? 'guest' : 'guests'}</option>)}
          </select>
        </Field>
        <Field id="booking-date" label="Date" error={errors['booking-date']}>
          <input {...fieldA11y('booking-date', errors)} type="date" min={clock?.date} max={clock?.max} required value={date} onChange={(event) => {
            setDate(event.target.value);
            setTime('');
            setErrors((previous) => ({ ...previous, 'booking-date': undefined, 'booking-time': undefined }));
          }} />
        </Field>
        <Field id="booking-time" label="Time (IST)" error={errors['booking-time']}>
          <select {...fieldA11y('booking-time', errors)} value={selectedTime} onChange={(event) => setTime(event.target.value)} required disabled={times.length === 0}>
            <option value="" disabled>{times.length === 0 ? 'No times available' : 'Select a time'}</option>
            {times.map((slot) => <option key={slot} value={slot}>{formatTime(slot)}</option>)}
          </select>
        </Field>
        <Field id="booking-requests" label="Special requests (optional)" wide>
          <textarea id="booking-requests" rows={3} maxLength={600} />
        </Field>
      </div>
      <button type="submit" className="button button-dark">Simulate reservation <ArrowUpRight size={16} aria-hidden /></button>
      <p className="form-disclosure">This demo creates no real booking. Form values stay on this page and are never stored by the site.</p>
    </form>
  );
}
