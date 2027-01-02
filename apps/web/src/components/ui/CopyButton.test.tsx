import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { CopyButton } from './CopyButton';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('CopyButton', () => {
  it('announces Copied in a live status element, keeps focus, and clears afterwards', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CopyButton text="secret" label="Copy secret" />);
    const button = screen.getByRole('button', { name: 'Copy secret' });
    const status = screen.getByRole('status');
    expect(status).toBeEmptyDOMElement();

    button.focus();
    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith('secret');
    expect(status).toHaveTextContent('Copied');
    expect(button).toHaveFocus();

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(status).toBeEmptyDOMElement();
  });
});
