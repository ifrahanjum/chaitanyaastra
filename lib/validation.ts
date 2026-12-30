export interface JoinSubmission {
  name: string;
  email: string;
  idea: string;
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors: Partial<Record<keyof T, string>> };

export const JOIN_LIMITS = {
  NAME_MAX: 100,
  EMAIL_MAX: 254,
  IDEA_MIN: 10,
  IDEA_MAX: 2000,
} as const;

// Rejects consecutive dots, leading/trailing dots in local/domain parts, and 1-char TLDs
const EMAIL_REGEX =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

// Zero-width spaces, directional marks, bidi overrides, and BOM
const INVISIBLE_FORMAT_CHARS_REGEX = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

export function stripControlChars(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(INVISIBLE_FORMAT_CHARS_REGEX, '');
}

export function hasLineBreak(value: string): boolean {
  return /[\r\n]/.test(value);
}

export function validateJoinSubmission(raw: unknown): ValidationResult<JoinSubmission> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ok: false,
      error: 'Invalid submission payload.',
      fieldErrors: {},
    };
  }

  const record = raw as Record<string, unknown>;
  const rawName = typeof record.name === 'string' ? stripControlChars(record.name) : '';
  const rawEmail = typeof record.email === 'string' ? stripControlChars(record.email) : '';
  const name = rawName.trim();
  const email = rawEmail.trim();
  const idea = typeof record.idea === 'string' ? stripControlChars(record.idea).trim() : '';

  const fieldErrors: Partial<Record<keyof JoinSubmission, string>> = {};

  if (!name) {
    fieldErrors.name = 'Full name is required.';
  } else if (hasLineBreak(rawName)) {
    fieldErrors.name = 'Full name must be a single line.';
  } else if (name.length > JOIN_LIMITS.NAME_MAX) {
    fieldErrors.name = `Full name must be at most ${JOIN_LIMITS.NAME_MAX} characters.`;
  }

  if (!email) {
    fieldErrors.email = 'Email address is required.';
  } else if (hasLineBreak(rawEmail) || email.length > JOIN_LIMITS.EMAIL_MAX || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (!idea) {
    fieldErrors.idea = 'Project idea or query is required.';
  } else if (idea.length < JOIN_LIMITS.IDEA_MIN) {
    fieldErrors.idea = `Please provide at least ${JOIN_LIMITS.IDEA_MIN} characters.`;
  } else if (idea.length > JOIN_LIMITS.IDEA_MAX) {
    fieldErrors.idea = `Idea or query must be at most ${JOIN_LIMITS.IDEA_MAX} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = fieldErrors.name ?? fieldErrors.email ?? fieldErrors.idea ?? 'Validation failed.';
    return { ok: false, error: firstError, fieldErrors };
  }

  return { ok: true, data: { name, email, idea } };
}
