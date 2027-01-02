import { NavLink, useLocation } from 'react-router-dom';
import { DRAWER_NAV, NAV_ICONS, PRIMARY_NAV, SECONDARY_NAV } from './nav';

const MORE_ITEMS = [...DRAWER_NAV, ...SECONDARY_NAV];

export function MobileNav({ onMore }: { onMore: () => void }) {
  const { pathname } = useLocation();
  const moreActive = MORE_ITEMS.some((n) => pathname === n.to || pathname.startsWith(`${n.to}/`));
  return (
    <nav className="mnav" aria-label="Primary">
      {PRIMARY_NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          className={({ isActive }) => `mnav-tab${isActive ? ' on' : ''}`}
        >
          {n.icon}
          <span>{n.label}</span>
        </NavLink>
      ))}
      <button type="button" className={`mnav-tab${moreActive ? ' on' : ''}`} onClick={onMore}>
        {NAV_ICONS.more}
        <span>More</span>
      </button>
    </nav>
  );
}
