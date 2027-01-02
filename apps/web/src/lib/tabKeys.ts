import type { KeyboardEvent } from 'react';

export function onTabKeyDown<T extends string>(
  tabs: readonly T[],
  index: number,
  onSelect: (tab: T) => void,
) {
  return (e: KeyboardEvent<HTMLElement>) => {
    if (tabs.length === 0) return;
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    onSelect(tabs[next]!);
    const list = e.currentTarget.parentElement;
    list?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
}
