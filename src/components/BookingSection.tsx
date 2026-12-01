import { ArrowUpRight, CalendarClock } from 'lucide-react';
import { getBookingEmbedUrl, getBookingUrl } from '../config/contactConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock } from './MotionPrimitives';
import { SectionHeader } from './SharedUI';

/**
 * Google Calendar appointment schedule embed.
 * Availability (e.g. only from 18h), conflicts, invites and Meet links are all
 * handled by Google Calendar itself — this component only displays the booking page.
 * Renders nothing until a booking URL is configured in contactConfig.ts.
 */
export function BookingSection() {
  const { dict } = useLanguage();
  const bookingUrl = getBookingUrl();
  const embedUrl = getBookingEmbedUrl();

  if (!bookingUrl) return null;

  const openLink = (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] text-sm font-medium transition-colors"
    >
      <CalendarClock className="w-4 h-4" aria-hidden="true" />
      {dict.contact.bookingOpen}
      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
    </a>
  );

  return (
    <section
      aria-label={dict.contact.bookingTitle}
      className="max-w-[1180px] mx-auto px-4 sm:px-8 pb-16"
    >
      <RevealBlock y={16}>
        <SectionHeader
          kicker={dict.contact.bookingKicker}
          title={dict.contact.bookingTitle}
          lead={dict.contact.bookingLead}
          right={embedUrl ? openLink : undefined}
        />

        {embedUrl ? (
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl overflow-hidden">
            <iframe
              src={embedUrl}
              title={dict.contact.bookingIframeTitle}
              loading="lazy"
              className="block w-full h-[720px] border-0 bg-white"
            />
          </div>
        ) : (
          openLink
        )}
      </RevealBlock>
    </section>
  );
}
