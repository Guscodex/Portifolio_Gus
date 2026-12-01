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
const DEFAULT_GOOGLE_CALENDAR_BOOKING_URL = '';

export const CONTACT_CONFIG = {
  WEB3FORMS_ENDPOINT: 'https://api.web3forms.com/submit',
  WEB3FORMS_ACCESS_KEY:
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    DEFAULT_WEB3FORMS_ACCESS_KEY,
  /** Destination shown on the page and used by the mailto fallback */
  DESTINATION_EMAIL: 'gustavovilela58@gmail.com',
  /**
   * Google Calendar appointment schedule (booking page) URL.
   * Paste the link from Google Calendar → your appointment schedule → Share → Booking page.
   * Leave empty to hide the scheduling section. VITE_GOOGLE_CALENDAR_BOOKING_URL overrides it.
   */
  BOOKING_URL:
    (import.meta.env.VITE_GOOGLE_CALENDAR_BOOKING_URL as string | undefined)?.trim() ||
    DEFAULT_GOOGLE_CALENDAR_BOOKING_URL,
  /** Minimum interval (ms) between consecutive submissions on the client */
  RATE_LIMIT_MS: 30_000,
} as const;

export function isDirectDeliveryConfigured(): boolean {
  return CONTACT_CONFIG.WEB3FORMS_ACCESS_KEY.length > 0;
}

/**
 * Returns the booking page URL only if it points to Google Calendar,
 * so an arbitrary site can never be embedded by mistake.
 */
export function getBookingUrl(): string | null {
  try {
    const url = new URL(CONTACT_CONFIG.BOOKING_URL);
    const isGoogleCalendar =
      url.protocol === 'https:' &&
      (url.hostname === 'calendar.google.com' || url.hostname === 'calendar.app.google');
    return isGoogleCalendar ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Full booking page links (calendar.google.com/calendar/appointments/...) can be
 * embedded inline; short links (calendar.app.google/...) only open in a new tab.
 */
export function getBookingEmbedUrl(): string | null {
  const raw = getBookingUrl();
  if (!raw) return null;
  const url = new URL(raw);
  if (url.hostname !== 'calendar.google.com' || !url.pathname.includes('/appointments/')) {
    return null;
  }
  url.searchParams.set('gv', 'true');
  return url.toString();
}
