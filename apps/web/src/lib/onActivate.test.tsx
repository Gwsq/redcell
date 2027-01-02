import { describe, expect, it, vi } from 'vitest';
import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { onActivate } from './onActivate';

describe('onActivate', () => {
  it('calls the handler and prevents default on Enter and Space', () => {
    const fn = vi.fn();
    render(
      <div data-testid="row" tabIndex={0} onKeyDown={onActivate(fn)}>
        <button type="button">Action</button>
      </div>,
    );
    const row = screen.getByTestId('row');

    const enter = createEvent.keyDown(row, { key: 'Enter' });
    fireEvent(row, enter);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(enter.defaultPrevented).toBe(true);

    const space = createEvent.keyDown(row, { key: ' ' });
    fireEvent(row, space);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(space.defaultPrevented).toBe(true);
  });

  it('ignores other keys and leaves default action alone', () => {
    const fn = vi.fn();
    render(
      <div data-testid="row" tabIndex={0} onKeyDown={onActivate(fn)}>
        <button type="button">Action</button>
      </div>,
    );
    const row = screen.getByTestId('row');

    for (const key of ['a', 'Tab']) {
      const event = createEvent.keyDown(row, { key });
      fireEvent(row, event);
      expect(event.defaultPrevented).toBe(false);
    }
    expect(fn).not.toHaveBeenCalled();
  });

  it('ignores Enter on a nested button', () => {
    const fn = vi.fn();
    render(
      <div data-testid="row" tabIndex={0} onKeyDown={onActivate(fn)}>
        <button type="button">Action</button>
      </div>,
    );

    const button = screen.getByRole('button', { name: 'Action' });
    const event = createEvent.keyDown(button, { key: 'Enter' });
    fireEvent(button, event);
    expect(fn).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });
});
