// Website enquiries go to this address. Change it here to update every email link on the site.
export const CONTACT_EMAIL = 'emma@thelionessco.com.au';

// Builds a link that opens the visitor's email app with the message started for them.
export function mailtoLink(subject?: string, body?: string) {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);
  return `mailto:${CONTACT_EMAIL}${params.length ? `?${params.join('&')}` : ''}`;
}
