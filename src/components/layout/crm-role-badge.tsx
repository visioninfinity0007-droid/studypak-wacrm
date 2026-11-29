import { Crown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

interface CrmRoleBadgeProps {
  ownerLabel: string;
  userLabel: string;
}

export function CrmRoleBadge({ ownerLabel, userLabel }: CrmRoleBadgeProps) {
  const pathname = usePathname();
  const { isPlatformAdmin, profileLoading } = useAuth();

  if (profileLoading) return null;

  const showOwner = isPlatformAdmin && pathname === '/admin';

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase',
        showOwner
          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
          : 'border-border bg-muted text-muted-foreground'
      )}
    >
      {showOwner ? <Crown className="size-3" aria-hidden="true" /> : null}
      {showOwner ? ownerLabel : userLabel}
    </span>
  );
}
