import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Mail, X } from 'lucide-react';
import CopyEmailButton from './CopyEmailButton';
import { CONTACT_EMAIL, mailtoLink, gmailLink, outlookLink, microsoft365Link } from '../config/contact';

interface EmailLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  subject?: string;
  body?: string;
}

// Phones and tablets have a mail app ready, and webmail compose links are unreliable there.
// (Newer iPads describe themselves as Macs, so they are recognised by their touch screen.)
function isPhoneOrTablet() {
  const { userAgent, maxTouchPoints } = navigator;
  return /Android|iPhone|iPad|iPod/i.test(userAgent) || (userAgent.includes('Macintosh') && maxTouchPoints > 1);
}

function EmailDialog({ subject, body, onClose }: { subject?: string; body?: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const options = [
    { label: 'Gmail', href: gmailLink(subject, body) },
    { label: 'Outlook.com or Hotmail', href: outlookLink(subject, body) },
    { label: 'Work or school Outlook', href: microsoft365Link(subject, body) },
    { label: 'Email app on this computer', href: mailtoLink(subject, body) },
  ];

  return createPortal(
    <dialog
      ref={dialogRef}
      className="email-dialog"
      aria-labelledby="email-dialog-title"
      onClose={onClose}
      // A click on the dimmed area around the box closes it.
      onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close(); }}
    >
      <div className="relative p-6 sm:p-8 text-center">
        <button type="button" onClick={() => dialogRef.current?.close()} className="absolute top-3 right-3 p-2 hover:opacity-70" style={{ color: 'var(--text-muted)' }} aria-label="Close">
          <X size={20} />
        </button>
        <Mail size={26} className="mx-auto mb-3" style={{ color: '#d9927a' }} />
        <h2 id="email-dialog-title" className="font-header text-[20px] sm:text-[22px] mb-2 text-theme-heading">How would you like to email us?</h2>
        <p className="font-body text-[13px] mb-5" style={{ color: 'var(--text-muted)' }}>Choose the email service you use.</p>
        <div className="flex flex-col gap-3">
          {options.map((option) => (
            <a
              key={option.label}
              href={option.href}
              target={option.href.startsWith('http') ? '_blank' : undefined}
              rel={option.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="font-body text-[13px] flex items-center justify-between gap-3 px-5 py-3.5 transition-all hover:opacity-80"
              style={{ color: 'var(--text-heading)', border: '1px solid #d9927a', borderRadius: 9999 }}
            >
              {option.label} <ArrowRight size={14} style={{ color: '#d9927a' }} />
            </a>
          ))}
        </div>
        <p className="font-body text-[12px] mt-6 mb-1" style={{ color: 'var(--text-muted)' }}>Or copy our address</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-body text-[14px] break-all text-theme-heading">{CONTACT_EMAIL}</span>
          <CopyEmailButton />
        </div>
      </div>
    </dialog>,
    document.body
  );
}

// Use this for every "email us" link. Phones and tablets open their mail app directly.
// Computers show a choice, because a website cannot tell whether a mail app is set up.
export default function EmailLink({ subject, body, children, ...linkProps }: EmailLinkProps) {
  const [open, setOpen] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const modifiedClick = event.metaKey || event.ctrlKey || event.shiftKey;
    const dialogSupported = typeof HTMLDialogElement !== 'undefined' && 'showModal' in HTMLDialogElement.prototype;
    if (modifiedClick || !dialogSupported || isPhoneOrTablet()) return;
    event.preventDefault();
    setOpen(true);
  };

  return (
    <>
      {/* The real email address stays in the link, so it works even if scripts fail. */}
      <a {...linkProps} href={mailtoLink(subject, body)} onClick={handleClick}>
        {children}
      </a>
      {open && <EmailDialog subject={subject} body={body} onClose={() => setOpen(false)} />}
    </>
  );
}
