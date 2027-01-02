import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useFormError } from './useFormError';

describe('useFormError', () => {
  it('tracks submit freshness and form visibility across open, close, reopen, and unmount', () => {
    const { result, unmount } = renderHook(() => useFormError());

    let firstSubmit!: ReturnType<typeof result.current.startSubmit>;
    act(() => {
      result.current.startForm();
      firstSubmit = result.current.startSubmit();
    });
    expect(firstSubmit.isLatest()).toBe(true);
    expect(firstSubmit.isShown()).toBe(true);

    act(() => {
      result.current.closeForm();
    });
    expect(firstSubmit.isLatest()).toBe(true);
    expect(firstSubmit.isShown()).toBe(false);

    let secondSubmit!: ReturnType<typeof result.current.startSubmit>;
    act(() => {
      result.current.startForm();
      secondSubmit = result.current.startSubmit();
    });
    expect(firstSubmit.isLatest()).toBe(false);
    expect(firstSubmit.isShown()).toBe(false);
    expect(secondSubmit.isLatest()).toBe(true);
    expect(secondSubmit.isShown()).toBe(true);

    unmount();
    expect(secondSubmit.isShown()).toBe(false);
  });

  it('clears the error on startForm and startSubmit', () => {
    const { result } = renderHook(() => useFormError());

    act(() => {
      result.current.setError('Name is taken');
    });
    expect(result.current.error).toBe('Name is taken');

    act(() => {
      result.current.startForm();
    });
    expect(result.current.error).toBeNull();

    act(() => {
      result.current.setError('Name is taken');
    });
    expect(result.current.error).toBe('Name is taken');

    act(() => {
      result.current.startSubmit();
    });
    expect(result.current.error).toBeNull();
  });
});
