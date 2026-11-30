/**
 * Centralized contact form configuration.
 *
 * Delivery uses Web3Forms (https://web3forms.com), which works on static hosts
 * such as GitHub Pages with no backend. The Web3Forms access key is a PUBLIC
 * identifier: it can only deliver form submissions to the email it was created
 * for, so it is safe to ship in the client bundle.
 *
 * The key below is the default; the build-time env var VITE_WEB3FORMS_ACCESS_KEY
 * overrides it when set (see README.md).
 */

const DEFAULT_WEB3FORMS_ACCESS_KEY = '078f7ce6-be78-49f1-8e65-b79eaf9dfb01';

export const CONTACT_CONFIG = {
  WEB3FORMS_ENDPOINT: 'https://api.web3forms.com/submit',
  WEB3FORMS_ACCESS_KEY:
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    DEFAULT_WEB3FORMS_ACCESS_KEY,
  /** Destination shown on the page and used by the mailto fallback */
  DESTINATION_EMAIL: 'gustavovilela58@gmail.com',
  /** Minimum interval (ms) between consecutive submissions on the client */
  RATE_LIMIT_MS: 30_000,
} as const;

export function isDirectDeliveryConfigured(): boolean {
  return CONTACT_CONFIG.WEB3FORMS_ACCESS_KEY.length > 0;
}
