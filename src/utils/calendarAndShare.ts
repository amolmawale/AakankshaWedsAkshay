import { CelebrationEvent, InvitationConfig } from '../types/invitation';

export function getGoogleCalendarUrl(event: CelebrationEvent): string {
  const title = encodeURIComponent(
    `${event.title} — Aakanksha & Akshay Wedding Celebrations`
  );
  const location = encodeURIComponent(
    `${event.venueName}, ${event.venueAddress.join(', ')}`
  );
  const details = encodeURIComponent(
    `${event.message}\n\nHosted with love by ${event.hostedBy || 'Bijwe Family'}.\nVenue Maps: ${event.mapUrl}`
  );
  const dates = `${event.isoStart}/${event.isoEnd}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}&ctz=Asia/Kolkata`;
}

export function downloadIcsFile(event: CelebrationEvent): void {
  const title = `${event.title} — Aakanksha & Akshay Wedding`;
  const location = `${event.venueName}, ${event.venueAddress.join(', ')}`;
  const description = `${event.message} | Hosted by ${event.hostedBy || 'Bijwe Family'} | Map: ${event.mapUrl}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bijwe Family Royal Wedding//Aakanksha & Akshay//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@aakanksha-akshay-wedding.com`,
    `DTSTAMP:20260101T000000Z`,
    `DTSTART;TZID=Asia/Kolkata:${event.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.isoEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Aakanksha-Akshay-${event.title.toLowerCase().replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function generateWhatsAppShareUrl(config: InvitationConfig): string {
  const text = [
    `*${config.section01_opening.invocation}*`,
    ``,
    `*${config.section01_opening.hostFamily}* requests the pleasure of your gracious presence at the wedding celebrations of`,
    ``,
    `*${config.section01_opening.brideFullName}*`,
    `with`,
    `*${config.section01_opening.groomFullName}*`,
    ``,
    `*Save The Date:* ${config.section06_savethedate.dateText} (${config.section06_savethedate.dayText})`,
    `*Wedding Venue:* ${config.section15_venue.venueName}, ${config.section15_venue.venueAddress.join(' ')}`,
    `*Directions:* ${config.section15_venue.mapUrl}`,
    ``,
    `Open our Royal Wedding Invitation:`,
    typeof window !== 'undefined' ? window.location.href : '',
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
