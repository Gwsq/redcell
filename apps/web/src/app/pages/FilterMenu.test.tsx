import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FilterMenu } from './shared';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('FilterMenu', () => {
  it('aligns to the right edge when opening near the right side of a narrow viewport', () => {
    Object.defineProperty(window, 'innerWidth', { value: 360, configurable: true });
    render(
      <FilterMenu
        prefix="Sort: "
        value="newest"
        options={[
          { value: 'newest', label: 'Newest' },
          { value: 'oldest', label: 'Oldest' },
        ]}
        onChange={() => {}}
      />,
    );

    const wrap = screen.getByRole('button', { name: /Sort:/ }).parentElement!;
    vi.spyOn(wrap, 'getBoundingClientRect').mockReturnValue({
      left: 230,
      right: 344,
      top: 100,
      bottom: 132,
      width: 114,
      height: 32,
      x: 230,
      y: 100,
      toJSON: () => ({}),
    });

    fireEvent.click(screen.getByRole('button', { name: /Sort:/ }));
    const menu = wrap.querySelector('.menu') as HTMLElement;
    expect(menu).toHaveClass('right');
  });

  it('keeps default left alignment when there is room on the right', () => {
    Object.defineProperty(window, 'innerWidth', { value: 360, configurable: true });
    render(
      <FilterMenu
        prefix="Status: "
        value="all"
        options={[{ value: 'all', label: 'All' }]}
        onChange={() => {}}
      />,
    );

    const wrap = screen.getByRole('button', { name: /Status:/ }).parentElement!;
    vi.spyOn(wrap, 'getBoundingClientRect').mockReturnValue({
      left: 16,
      right: 116,
      top: 100,
      bottom: 132,
      width: 100,
      height: 32,
      x: 16,
      y: 100,
      toJSON: () => ({}),
    });

    fireEvent.click(screen.getByRole('button', { name: /Status:/ }));
    const menu = wrap.querySelector('.menu') as HTMLElement;
    expect(menu).not.toHaveClass('right');
  });
});
