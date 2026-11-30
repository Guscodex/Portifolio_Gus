/**
 * Centralized static contact & EmailJS configuration.
 *
 * Compatible with GitHub Pages (zero backend required).
 * Only EmailJS PUBLIC identifiers belong here — never place private keys or passwords.
 *
 * Setup instructions are documented in README.md.
 * You may configure values via Vite build-time env vars (VITE_EMAILJS_*)
 * or replace the placeholders below directly before building for GitHub Pages.
 */

export const CONTACT_CONFIG = {
  EMAILJS_SERVICE_ID:
    (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined) || 'YOUR_EMAILJS_SERVICE_ID',
  EMAILJS_TEMPLATE_ID:
    (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) || 'YOUR_EMAILJS_TEMPLATE_ID',
  EMAILJS_PUBLIC_KEY:
    (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined) || 'YOUR_EMAILJS_PUBLIC_KEY',
  /** Centralized destination email used for direct copy and mailto fallback */
  DESTINATION_EMAIL: 'gustavovilela58@gmail.com',
  /** Minimum interval (ms) between consecutive submissions on the client */
  RATE_LIMIT_MS: 30_000,
} as const;

const PLACEHOLDER_PREFIX = 'YOUR_EMAILJS_';

export function isEmailJsConfigured(): boolean {
  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } = CONTACT_CONFIG;
  return Boolean(
    EMAILJS_SERVICE_ID &&
      EMAILJS_TEMPLATE_ID &&
      EMAILJS_PUBLIC_KEY &&
      !EMAILJS_SERVICE_ID.startsWith(PLACEHOLDER_PREFIX) &&
      !EMAILJS_TEMPLATE_ID.startsWith(PLACEHOLDER_PREFIX) &&
      !EMAILJS_PUBLIC_KEY.startsWith(PLACEHOLDER_PREFIX)
  );
}
