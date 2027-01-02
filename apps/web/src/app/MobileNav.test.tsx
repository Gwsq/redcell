import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MobileNav } from './MobileNav';

describe('MobileNav', () => {
  it('renders the primary destinations as tab links', () => {
    render(
      <MemoryRouter>
        <MobileNav onMore={() => {}} />
      </MemoryRouter>,
    );
    for (const label of ['Overview', 'Sessions', 'Findings', 'Reports']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('marks the active route', () => {
    render(
      <MemoryRouter initialEntries={['/findings']}>
        <MobileNav onMore={() => {}} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Findings' }).className).toContain('on');
  });

  it('calls onMore when the More tab is tapped', () => {
    const onMore = vi.fn();
    render(
      <MemoryRouter>
        <MobileNav onMore={onMore} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(onMore).toHaveBeenCalledOnce();
  });

  it('highlights More on secondary and drawer routes and their detail pages, not on main or session routes', () => {
    for (const path of ['/servers', '/settings', '/playbooks', '/servers/srv-1']) {
      const view = render(
        <MemoryRouter initialEntries={[path]}>
          <MobileNav onMore={() => {}} />
        </MemoryRouter>,
      );
      expect(screen.getByRole('button', { name: 'More' }).className).toContain('on');
      view.unmount();
    }

    for (const path of ['/findings', '/sessions/ses-1']) {
      const view = render(
        <MemoryRouter initialEntries={[path]}>
          <MobileNav onMore={() => {}} />
        </MemoryRouter>,
      );
      expect(screen.getByRole('button', { name: 'More' }).className).not.toContain('on');
      view.unmount();
    }
  });
});
