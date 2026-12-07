import { useEffect, useState } from 'react';
import { GraduationCap, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { acknowledgeDoctoralWelcome, hasSeenDoctoralWelcome, shouldShowDoctoralWelcome } from '@/utils/doctoralWelcome';

interface DoctoralWelcomeProps {
  fullName: string;
  userId: string;
  ownerId: string;
  status: string;
}

export default function DoctoralWelcome({ fullName, userId, ownerId, status }: DoctoralWelcomeProps) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setOpen(false);
    if (shouldShowDoctoralWelcome(status, ownerId, userId, false)) {
      hasSeenDoctoralWelcome().then((seen) => {
        if (!cancelled) setOpen(shouldShowDoctoralWelcome(status, ownerId, userId, seen));
      }).catch(() => { /* A failed check must not interrupt the doctoral dashboard. */ });
    }
    return () => { cancelled = true; };
  }, [userId, ownerId, status]);

  const dismiss = async () => {
    if (saving) return;
    setSaving(true);
    setError(false);
    try {
      await acknowledgeDoctoralWelcome();
      setOpen(false);
    } catch { setError(true); }
    finally { setSaving(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) void dismiss(); }}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-xl rounded-lg border-t-4 border-t-primary p-6 sm:p-8" onInteractOutside={(event) => event.preventDefault()}>
        <div className="flex items-center gap-3 text-primary">
          <GraduationCap className="h-9 w-9 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">ICMPP · Comunitatea doctorală</p>
        </div>
        <DialogTitle className="break-words text-2xl leading-snug tracking-normal sm:text-3xl">Bun venit, {fullName.trim() || 'dragă doctorand'}!</DialogTitle>
        <DialogDescription className="text-base leading-relaxed text-foreground">
          Ne bucurăm că faci parte din comunitatea doctorală a Institutului de Chimie Macromoleculară „Petru Poni”. Fiecare întrebare, fiecare idee și fiecare pas al cercetării tale îmbogățesc viața academică a institutului.
        </DialogDescription>
        <p className="text-base leading-relaxed text-muted-foreground">Îți dorim un parcurs doctoral cu descoperiri valoroase, colaborări frumoase și încredere în propriile idei. Suntem alături de tine în această călătorie.</p>
        <div className="border-t border-border pt-4">
          <p className="font-display text-base text-foreground">Cu încredere în viitorul tău,</p>
          <p className="mt-1 font-semibold text-primary">Familia ICMPP</p>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">Confirmarea nu a putut fi salvată. Verifică legătura la internet și încearcă din nou.</p>}
        <Button className="mt-2 w-full sm:w-auto sm:justify-self-end" disabled={saving} onClick={() => void dismiss()}>
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin motion-reduce:animate-none" /> : <ArrowRight className="mr-2 h-4 w-4" />}
          {saving ? 'Se salvează…' : 'Începem împreună'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}