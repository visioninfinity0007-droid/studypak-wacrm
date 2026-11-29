import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { CrmRoleBadge } from './crm-role-badge';

const { useAuth, usePathname } = vi.hoisted(() => ({
  useAuth: vi.fn(),
  usePathname: vi.fn(),
}));

vi.mock('@/hooks/use-auth', () => ({ useAuth }));
vi.mock('next/navigation', () => ({ usePathname }));

const badge = createElement(CrmRoleBadge, {
  ownerLabel: 'Owner',
  userLabel: 'User',
});

describe('CrmRoleBadge', () => {
  it.each([
    {
      pathname: '/admin',
      isPlatformAdmin: true,
      isOwner: false,
      label: 'Owner',
    },
    {
      pathname: '/admin',
      isPlatformAdmin: false,
      isOwner: true,
      label: 'User',
    },
    {
      pathname: '/dashboard',
      isPlatformAdmin: true,
      isOwner: true,
      label: 'User',
    },
    {
      pathname: '/dashboard',
      isPlatformAdmin: false,
      isOwner: false,
      label: 'User',
    },
  ])(
    'shows $label on $pathname for platform admin=$isPlatformAdmin and college owner=$isOwner',
    ({ pathname, isPlatformAdmin, isOwner, label }) => {
      usePathname.mockReturnValue(pathname);
      useAuth.mockReturnValue({
        isPlatformAdmin,
        isOwner,
        profileLoading: false,
      });

      const markup = renderToStaticMarkup(badge);
      expect(markup).toContain(`>${label}</span>`);
      expect(markup.includes('<svg')).toBe(label === 'Owner');
    }
  );

  it('waits for the platform role to resolve', () => {
    usePathname.mockReturnValue('/admin');
    useAuth.mockReturnValue({ isPlatformAdmin: false, profileLoading: true });

    expect(renderToStaticMarkup(badge)).toBe('');
  });
});
