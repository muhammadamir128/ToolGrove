/** Sign-in and registration rules, shared by the forms and the API. Each check returns the message to show, if any. */

// Same pattern the API's email schema uses, so the form never accepts what the server rejects.
const EMAIL = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

export const MAX_LENGTH = { name: 80, email: 200, password: 200 } as const;

export const PASSWORD_RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: "8+ characters", test: (value) => value.length >= 8 },
  { label: "Uppercase", test: (value) => /[A-Z]/.test(value) },
  { label: "Lowercase", test: (value) => /[a-z]/.test(value) },
  { label: "Number", test: (value) => /\d/.test(value) },
];

export function nameError(value: string): string | undefined {
  const name = value.trim();
  if (!name) return "Enter your full name.";
  if (!/^[\p{L}\p{M} .'’-]+$/u.test(name)) return "Use letters and spaces only.";
  if ((name.match(/\p{L}/gu)?.length ?? 0) < 2) return "Enter at least 2 letters.";
  if (name.length > MAX_LENGTH.name) return `Use at most ${MAX_LENGTH.name} characters.`;
}

export function emailError(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  if (email.length > MAX_LENGTH.email || !EMAIL.test(email)) return "Enter a valid email, like you@example.com.";
}

/** For new passwords only: existing accounts keep signing in with the password they already have. */
export function newPasswordError(value: string): string | undefined {
  if (!value) return "Create a password.";
  if (value.length > MAX_LENGTH.password) return `Use at most ${MAX_LENGTH.password} characters.`;
  if (!PASSWORD_RULES.every((rule) => rule.test(value))) return "Password is too weak.";
}

export function confirmError(password: string, confirm: string): string | undefined {
  if (!confirm) return "Re-enter your password.";
  if (confirm !== password) return "The passwords do not match.";
}
