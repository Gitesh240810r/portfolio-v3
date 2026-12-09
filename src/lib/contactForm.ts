export interface ContactValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

/** Pure validation for the contact form (kept framework-free so it is unit-testable). */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.length < 2) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (values.message.length < 10) {
    errors.message = "Give me a sentence or two about the project (10+ characters).";
  }
  return errors;
}

/** Compose a mailto: URL with encoded subject/body (raw & or ? in values must not truncate it). */
export function buildMailto(recipient: string, values: ContactValues): string {
  const subject = encodeURIComponent(`${values.projectType} — from ${values.name}`);
  const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
