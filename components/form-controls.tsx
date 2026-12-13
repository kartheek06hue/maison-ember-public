import type { ReactNode } from 'react';

export type FieldErrors = Record<string, string | undefined>;

export function Field({ id, label, error, hint, children, wide }: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`field ${wide ? 'field-wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {hint && <span className="field-hint" id={`${id}-hint`}>{hint}</span>}
      {children}
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}

export function fieldA11y(id: string, errors: FieldErrors, hint = false) {
  const descriptions = [hint ? `${id}-hint` : '', errors[id] ? `${id}-error` : ''].filter(Boolean).join(' ');
  return { id, 'aria-invalid': errors[id] ? true : undefined, 'aria-describedby': descriptions || undefined };
}

// IDs also work with namedItem. Omitting name attributes keeps native submissions free of field values.
export function fieldValue(form: HTMLFormElement, id: string) {
  return (form.elements.namedItem(id) as HTMLInputElement).value.trim();
}

export function focusInvalidField(form: HTMLFormElement, errors: FieldErrors) {
  const id = Object.keys(errors).find((key) => errors[key]);
  if (id) requestAnimationFrame(() => (form.elements.namedItem(id) as HTMLElement | null)?.focus());
  return Boolean(id);
}

export function guestNameError(value: string) {
  return value.length < 2 ? 'Enter a name with at least 2 characters.' : undefined;
}

export function emailError(value: string) {
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Enter a valid email address.' : undefined;
}
