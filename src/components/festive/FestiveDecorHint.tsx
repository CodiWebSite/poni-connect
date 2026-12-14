import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useFestiveDecor } from '@/hooks/useFestiveDecor';
import { X } from 'lucide-react';

const storageKey = (userId: string) => `icmpp-festive-decor-hint-dismissed-${userId}`;

/**
 * Tells people on the dashboard where the festive decor switch is and lets them
 * turn it off straight from the notice. Dismissal is remembered per account.
 */
const FestiveDecorHint = () => {
  const { user } = useAuth();
  const { season, decorOff, toggle } = useFestiveDecor();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (!user) return;
    try {
      setDismissed(localStorage.getItem(storageKey(user.id)) === 'true');
    } catch {
      setDismissed(false);
    }
  }, [user]);

  if (!season || !user || dismissed) return null;

  const hide = () => {
    setDismissed(true);
    try {
      localStorage.setItem(storageKey(user.id), 'true');
    } catch {
      /* storage blocked: the notice just comes back next visit */
    }
  };

  return (
    <div className="mt-3 flex items-start gap-2 rounded-xl border border-primary/25 bg-primary/5 px-4 py-2.5 animate-fade-in relative">
      <span aria-hidden="true" className="mt-0.5 text-base leading-none">❄️</span>
      <p className="pr-6 text-xs text-foreground md:text-sm">
        Decorul de Crăciun poate fi pornit sau oprit oricând: apăsați fulgul{' '}
        <span className="font-semibold">❄️</span> din bara de sus, lângă butonul de temă.
        {decorOff ? ' Acum este oprit.' : ' Acum este pornit.'}
        <button
          type="button"
          onClick={toggle}
          className="ml-1 font-semibold text-primary underline-offset-2 hover:underline"
        >
          {decorOff ? 'Pornește-l' : 'Oprește-l'}
        </button>
      </p>
      <button
        type="button"
        onClick={hide}
        aria-label="Ascunde acest mesaj"
        className="absolute right-1.5 top-1.5 rounded-md p-1 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default FestiveDecorHint;
