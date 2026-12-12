import type { EclipseEvent } from '@/data';

/** RFC 5545 text escaping. */
const esc = (text: string) => text.replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

/** Downloads an .ics file so the eclipse can be added to any calendar app. */
export const downloadIcs = (event: EclipseEvent) => {
  const start = new Date(event.date.getTime() - 60 * 60 * 1000);
  const end = new Date(event.date.getTime() + 60 * 60 * 1000);
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eclipsers//Eclipse Calendar//EN',
    'BEGIN:VEVENT',
    `UID:eclipse-${event.id}@eclipsers`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(event.title)}`,
    `DESCRIPTION:${esc(`${event.description} Visible from: ${event.visibility.join(', ')}.`)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(event.title)} tomorrow`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.title.toLowerCase().replace(/\s+/g, '-')}-${event.date.getUTCFullYear()}.ics`;
  link.click();
  URL.revokeObjectURL(url);
};
