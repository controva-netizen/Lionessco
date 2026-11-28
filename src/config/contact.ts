// Website enquiries go to this address. Change it here to update every email link on the site.
export const CONTACT_EMAIL = 'emma@thelionessco.com.au';

// Builds a link that opens the visitor's email app with the message started for them.
export function mailtoLink(subject?: string, body?: string) {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);
  return `mailto:${CONTACT_EMAIL}${params.length ? `?${params.join('&')}` : ''}`;
}

// Webmail links open a new message in the browser, with no email app needed.
function webmailLink(address: string, subjectKey: string, subject?: string, body?: string) {
  const params = [`to=${encodeURIComponent(CONTACT_EMAIL)}`];
  if (subject) params.push(`${subjectKey}=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `${address}${address.includes('?') ? '&' : '?'}${params.join('&')}`;
}

export const gmailLink = (subject?: string, body?: string) =>
  webmailLink('https://mail.google.com/mail/?view=cm&fs=1', 'su', subject, body);

export const outlookLink = (subject?: string, body?: string) =>
  webmailLink('https://outlook.live.com/mail/0/deeplink/compose', 'subject', subject, body);

export const microsoft365Link = (subject?: string, body?: string) =>
  webmailLink('https://outlook.office.com/mail/deeplink/compose', 'subject', subject, body);
