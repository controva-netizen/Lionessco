import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_EMAIL } from '../config/contact';

async function copyText(text: string, container: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers. The field sits beside the button so it also works inside a dialog.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    container.appendChild(field);
    field.select();
    field.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    field.remove();
    return copied;
  }
}

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const container = event.currentTarget.parentElement ?? document.body;
    if (await copyText(CONTACT_EMAIL, container)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button type="button" onClick={handleClick} className="font-body text-[10px] font-semibold uppercase tracking-[2px] inline-flex items-center gap-1.5 py-2 hover:opacity-80" style={{ color: '#d9927a' }}>
      {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
    </button>
  );
}
