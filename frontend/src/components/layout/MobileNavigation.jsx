import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from './navItems.js';
import { useWorkoutSession } from '../../context/WorkoutSessionContext.jsx';

export default function MobileNavigation() {
  const { session } = useWorkoutSession();
  const hasLiveSession = session && session.status !== 'completed';

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal-800 bg-charcoal-900/90 backdrop-blur lg:hidden"
    >
      <ul className="flex items-stretch justify-around">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-1 px-1 py-2.5 text-[11px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime-accent ${
                  isActive ? 'text-lime-bright' : 'text-zinc-500 hover:text-zinc-200'
                }`
              }
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
              {to === '/workout' && hasLiveSession && (
                <span
                  className="absolute right-1/4 top-1.5 h-2 w-2 animate-pulse rounded-full bg-lime-accent"
                  aria-label="Workout in progress"
                />
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
