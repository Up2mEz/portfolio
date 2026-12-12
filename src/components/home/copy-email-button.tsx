'use client';

import { useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

type Props = { email: string; label: string; doneLabel: string };

export function CopyEmailButton({ email, label, doneLabel }: Props) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      /* Clipboard blocked: the mailto link beside this button still works. */
    }
  }

  return (
    <Button type="button" variant="outline" size="lg" onClick={copy}>
      {done ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </Button>
  );
}
